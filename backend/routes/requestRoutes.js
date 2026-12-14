const express = require("express");
const router = express.Router();

const JoinRequest = require("../models/JoinRequest");
const Project = require("../models/Project");
const Notification = require("../models/Notification");
const authMiddleware = require("../middleware/authMiddleware");

// ==========================================
// 1. SEND JOIN REQUEST
// POST /api/requests
// ==========================================
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { projectId, message } = req.body || {};

        if (!projectId) {
            return res.status(400).json({
                success: false,
                message: "Project ID is required"
            });
        }

        const project = await Project.findById(projectId);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        // Check project capacity
        const currentMembers = project.members.length + 1;

        if (currentMembers >= project.teamSize) {
            return res.status(400).json({
                success: false,
                message: "This project is already full"
            });
        }

        if (project.createdBy.toString() === req.userId) {
            return res.status(400).json({
                success: false,
                message: "You cannot request to join your own project"
            });
        }

        // Prevent existing team members from requesting again
        const alreadyMember = project.members.some(
            member => member.toString() === req.userId
        );

        if (alreadyMember) {
            return res.status(400).json({
                success: false,
                message: "You are already part of this project"
            });
        }

        const existingRequest = await JoinRequest.findOne({
            project: projectId,
            student: req.userId,
            status: "pending"
        });

        if (existingRequest) {
            return res.status(400).json({
                success: false,
                message: "You already have a pending request"
            });
        }

        const joinRequest = await JoinRequest.create({
            project: projectId,
            student: req.userId,
            message
        });

        // CREATE NOTIFICATION FOR PROJECT CREATOR
        await Notification.create({
            recipient: project.createdBy,
            sender: req.userId,
            project: project._id,
            type: "join_request",
            message: `A student has requested to join your project "${project.title}".`
        });

        res.status(201).json({
            success: true,
            message: "Join request sent successfully!",
            joinRequest
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 2. GET REQUESTS RECEIVED
// GET /api/requests/received
// ==========================================
router.get("/received", authMiddleware, async (req, res) => {
    try {
        const myProjects = await Project.find({
            createdBy: req.userId
        }).select("_id");

        const projectIds = myProjects.map(project => project._id);

        const requests = await JoinRequest.find({
            project: { $in: projectIds }
        })
            .populate("student", "name email skills interests bio")
            .populate("project", "title category");

        res.status(200).json({
            success: true,
            count: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 3. GET REQUESTS SENT BY LOGGED-IN STUDENT
// GET /api/requests/sent
// ==========================================
router.get("/sent", authMiddleware, async (req, res) => {
    try {
        const requests = await JoinRequest.find({
            student: req.userId
        })
            .populate("project", "title description category teamSize createdBy")
            .populate("student", "name email");

        res.status(200).json({
            success: true,
            count: requests.length,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ==========================================
// 4. ACCEPT OR REJECT JOIN REQUEST
// PUT /api/requests/:id
// ==========================================
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Status must be accepted or rejected"
            });
        }

        const joinRequest = await JoinRequest.findById(req.params.id)
            .populate("project");

        if (!joinRequest) {
            return res.status(404).json({
                success: false,
                message: "Join request not found"
            });
        }

        if (joinRequest.project.createdBy.toString() !== req.userId) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to manage this request"
            });
        }

        if (joinRequest.status !== "pending") {
            return res.status(400).json({
                success: false,
                message: "This request has already been processed"
            });
        }

        if (status === "accepted") {
            const project = await Project.findById(joinRequest.project._id);

            if (!project) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }

            const currentMembers = project.members.length + 1;

            if (currentMembers >= project.teamSize) {
                return res.status(400).json({
                    success: false,
                    message: "Project team is already full"
                });
            }

            const alreadyMember = project.members.some(
                member => member.toString() === joinRequest.student.toString()
            );

            if (!alreadyMember) {
                project.members.push(joinRequest.student);
                await project.save();
            }
        }

        joinRequest.status = status;
        await joinRequest.save();

        // CREATE NOTIFICATION FOR STUDENT
        await Notification.create({
            recipient: joinRequest.student,
            sender: req.userId,
            project: joinRequest.project._id,
            type: status === "accepted"
                ? "request_accepted"
                : "request_rejected",
            message: status === "accepted"
                ? `Your request to join "${joinRequest.project.title}" has been accepted!`
                : `Your request to join "${joinRequest.project.title}" has been rejected.`
        });

        res.status(200).json({
            success: true,
            message: `Join request ${status} successfully!`,
            joinRequest
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

module.exports = router;