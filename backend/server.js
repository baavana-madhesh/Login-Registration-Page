const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const app = express();
require('dotenv').config();
/* ------------------ MIDDLEWARE ------------------ */
app.use(cors());
app.use(express.json());

/* ------------------ CONFIG ------------------ */
const PORT = process.env.PORT||5000;
const SECRET =process.env.SECRET|| "mysecretkey"; // for learning (use .env in real apps)

/* ------------------ DATABASE ------------------ */
const MONGO_URI=process.env.MONGO_URI||"mongodb+srv://baavanacs23_db_user:eoLcSG8WwDaxjC2s@cluster0.rkuy8cf.mongodb.net/studentdb?appName=Cluster0";
mongoose .connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB error:", err));

/* ------------------ SCHEMA & MODEL ------------------ */
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },

    firstName: String,
    lastName: String,
    collegeName: String,
    branch: String,
    yearOfStudy: String,
    phoneNumber: String,
    address: String,
    gender: String,
}, {
    timestamps: true
});

const Student = mongoose.model("Student", studentSchema);

/* ------------------ MIDDLEWARE: VERIFY JWT TOKEN ------------------ */
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({
            message: "No token provided"
        });
    }

    try {
        const decoded = jwt.verify(token, SECRET);
        req.userId = decoded.id;
        next();
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }
};

/* ------------------ REGISTER ------------------ */
app.post("/register", async (req, res) => {
    try {
        const {
            name,
            email,
            password
        } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await Student.findOne({
            email
        });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await Student.create({
            name,
            email,
            password: hashedPassword,
        });

        console.log("✅ User registered:", email);
        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name,
                email
            }
        });
    } catch (err) {
        console.error("❌ Register error:", err.message);
        res.status(500).json({
            message: "Registration failed: " + err.message
        });
    }
});

/* ------------------ LOGIN ------------------ */
app.post("/login", async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await Student.findOne({
            email
        });
        if (!user) {
            return res.status(400).json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign({
            id: user._id
        }, SECRET, {
            expiresIn: "1h"
        });

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({
            message: "Login failed"
        });
    }
});

/* ------------------ GET PROFILE ------------------ */
app.get("/profile", verifyToken, async (req, res) => {
    try {
        const user = await Student.findById(req.userId).select("-password");
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.json(user);
    } catch (err) {
        console.error("❌ Get profile error:", err.message);
        res.status(500).json({
            message: "Failed to fetch profile"
        });
    }
});

/* ------------------ UPDATE PROFILE ------------------ */
app.put("/profile", verifyToken, async (req, res) => {
    try {
        const updatedUser = await Student.findByIdAndUpdate(
            req.userId,
            req.body, {
                new: true
            }
        ).select("-password");

        console.log("✅ Profile updated for user:", req.userId);
        res.json({
            message: "Profile updated",
            user: updatedUser
        });
    } catch (err) {
        console.error("❌ Profile update error:", err.message);
        res.status(500).json({
            message: "Profile update failed"
        });
    }
});

/* ------------------ START SERVER ------------------ */
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});