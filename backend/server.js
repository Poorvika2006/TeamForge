
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
console.log("USER ROUTES IMPORTED:", typeof userRoutes);
const projectRoutes = require("./routes/projectRoutes");
const requestRoutes = require("./routes/requestRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const app = express();
app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/notifications", (req, res, next) => {
    console.log("NOTIFICATION REQUEST RECEIVED:", req.method, req.originalUrl);
    next();
}, notificationRoutes);
app.get("/api/users/test", (req, res) => {
    res.send("User routes are working!");
});
// Test routes
app.get("/", (req, res) => {
    res.send("Welcome to TeamForge Backend!");
});

app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "TeamForge API is working!"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`TeamForge server running on port ${PORT}`);
    });
};

startServer();
