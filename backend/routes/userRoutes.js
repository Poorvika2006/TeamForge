
const express = require("express");
const router = express.Router();

const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");


// ==========================================
// 1. GET LOGGED-IN USER PROFILE
// GET /api/users/profile
// ==========================================
router.get("/profile", authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 2. UPDATE LOGGED-IN USER PROFILE
// PUT /api/users/profile
// ==========================================

router.put("/profile", authMiddleware, async (req, res) => {
    try {
        const { skills, interests, bio } = req.body;

        if (
            skills !== undefined &&
            (!Array.isArray(skills) ||
             !skills.every(skill => typeof skill === "string" && skill.trim()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Skills must be an array of non-empty text values"
            });
        }

        if (
            interests !== undefined &&
            (!Array.isArray(interests) ||
             !interests.every(item => typeof item === "string" && item.trim()))
        ) {
            return res.status(400).json({
                success: false,
                message: "Interests must be an array of non-empty text values"
            });
        }

        if (bio !== undefined && typeof bio !== "string") {
            return res.status(400).json({
                success: false,
                message: "Bio must be text"
            });
        }

        if (bio !== undefined && bio.trim().length > 300) {
            return res.status(400).json({
                success: false,
                message: "Bio cannot exceed 300 characters"
            });
        }

        const updates = {};

        if (skills !== undefined) {
            updates.skills = skills.map(skill => skill.trim());
        }

        if (interests !== undefined) {
            updates.interests = interests.map(item => item.trim());
        }

        if (bio !== undefined) {
            updates.bio = bio.trim();
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 3. GET ALL STUDENTS
// GET /api/users
// ==========================================
router.get("/", authMiddleware, async (req, res) => {
    try {
        const students = await User.find({
            _id: { $ne: req.userId }
        }).select("-password");

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});




// ==========================================
// 5. SEARCH STUDENTS BY SKILL
// GET /api/users/search?skill=Java
// ==========================================
router.get("/search", authMiddleware, async (req, res) => {
    try {
        const { skill } = req.query;

        if (!skill || !skill.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a skill to search"
            });
        }

        const students = await User.find({
            _id: { $ne: req.userId },
            skills: {
                $regex: skill.trim(),
                $options: "i"
            }
        }).select("-password");

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});
// ==========================================
// 4. GET STUDENT PROFILE BY ID
// GET /api/users/:id
// ==========================================
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const student = await User.findById(req.params.id)
            .select("-password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        if (student._id.toString() === req.userId) {
            return res.status(400).json({
                success: false,
                message: "This is your own profile. Use /profile instead."
            });
        }

        res.status(200).json({
            success: true,
            student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


module.exports = router;
