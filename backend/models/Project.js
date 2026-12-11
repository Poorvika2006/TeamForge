
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, "Project title is required"],
        trim: true,
        minlength: [3, "Title must contain at least 3 characters"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },

    description: {
        type: String,
        required: [true, "Project description is required"],
        trim: true,
        minlength: [10, "Description must contain at least 10 characters"],
        maxlength: [1000, "Description cannot exceed 1000 characters"]
    },

    requiredSkills: {
        type: [{
            type: String,
            trim: true
        }],
        default: []
    },

    category: {
        type: String,
        required: [true, "Project category is required"],
        trim: true
    },

    teamSize: {
        type: Number,
        required: [true, "Team size is required"],
        min: [2, "Team size must be at least 2"],
        max: [10, "Team size cannot exceed 10"],
        validate: {
            validator: Number.isInteger,
            message: "Team size must be a whole number"
        }
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]

}, {
    timestamps: true
});

module.exports = mongoose.model("Project", projectSchema);
