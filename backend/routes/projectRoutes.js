
const express = require("express");
const router = express.Router();

const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");
const JoinRequest = require("../models/JoinRequest");
// ==========================================
// 1. CREATE A NEW PROJECT
// POST /api/projects
// ==========================================
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            title,
            description,
            requiredSkills,
            category,
            teamSize
        } = req.body;

        if (!title || !description || !category || teamSize === undefined) {
    return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
    });
}

if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof category !== "string"
) {
    return res.status(400).json({
        success: false,
        message: "Title, description and category must be text"
    });
}

if (title.trim().length < 3 || title.trim().length > 100) {
    return res.status(400).json({
        success: false,
        message: "Title must contain 3 to 100 characters"
    });
}

if (description.trim().length < 10 || description.trim().length > 1000) {
    return res.status(400).json({
        success: false,
        message: "Description must contain 10 to 1000 characters"
    });
}

if (!category.trim()) {
    return res.status(400).json({
        success: false,
        message: "Category cannot be empty"
    });
}

if (
    typeof teamSize !== "number" ||
    !Number.isInteger(teamSize) ||
    teamSize < 2 ||
    teamSize > 10
) {
    return res.status(400).json({
        success: false,
        message: "Team size must be a whole number between 2 and 10"
    });
}

        const project = await Project.create({
            title,
            description,
            requiredSkills,
            category,
            teamSize,
            createdBy: req.userId
        });

        res.status(201).json({
            success: true,
            message: "Project created successfully!",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});



// ==========================================
// 2. GET ALL PROJECTS WITH SEARCH & FILTER
// GET /api/projects?search=AI&category=Academic&skill=Java
// ==========================================
router.get("/", authMiddleware, async (req, res) => {
    try {
        const { search, category, skill } = req.query;

        const filter = {};

        // Search by project title
        if (search && search.trim()) {
            filter.title = {
                $regex: search.trim(),
                $options: "i"
            };
        }

        // Filter by category
        if (category && category.trim()) {
            filter.category = {
                $regex: `^${category.trim()}$`,
                $options: "i"
            };
        }

        // Filter by required skill
        if (skill && skill.trim()) {
            filter.requiredSkills = {
                $regex: skill.trim(),
                $options: "i"
            };
        }

        const projects = await Project.find(filter)
            .populate("createdBy", "name email")
            .populate("members", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 3. GET MY CREATED PROJECTS
// GET /api/projects/my-projects
// ==========================================
router.get("/my-projects", authMiddleware, async (req, res) => {
    try {
        const projects = await Project.find({
            createdBy: req.userId
        })
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 4. GET MY JOINED PROJECTS
// GET /api/projects/joined-projects
// ==========================================
router.get("/joined-projects", authMiddleware, async (req, res) => {
    try {
        const projects = await Project.find({
            members: req.userId
        })
            .populate("createdBy", "name email")
            .populate("members", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 5. GET SINGLE PROJECT BY ID
// GET /api/projects/:id
// ==========================================
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate("createdBy", "name email")
            .populate("members", "name email");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 6. DELETE PROJECT
// DELETE /api/projects/:id
// ==========================================
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        if (project.createdBy.toString() !== req.userId) {
            return res.status(403).json({
                success: false,
                message: "You can only delete your own projects"
            });
        }

        // Delete all join requests associated with this project
await JoinRequest.deleteMany({
    project: project._id
});

// Delete the project
await project.deleteOne();

        res.status(200).json({
            success: true,
            message: "Project deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


module.exports = router;
