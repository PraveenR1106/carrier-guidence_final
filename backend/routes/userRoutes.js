import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  try {
    console.log("📩 Signup request:", req.body);
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    console.log("✅ User saved:", newUser);
    res.status(201).json({ message: "User registered", user: { name, email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    console.log("📩 Login request:", req.body);
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    res.json({ 
      message: "Login successful", 
      user: { 
        _id: user._id,
        name: user.name, 
        email: user.email 
      } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Get user profile
router.get("/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ 
      profile: user.profile,
      user: {
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ message: err.message });
  }
});

// Update/Create user profile
router.post("/profile", async (req, res) => {
  try {
    console.log("📩 Profile update request:", req.body);
    const { userId, ...profileData } = req.body;
    
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update profile fields
    user.profile = {
      ...user.profile,
      ...profileData,
      profileCompleted: true
    };

    await user.save();
    console.log("✅ Profile updated for user:", userId);

    res.json({ 
      message: "Profile updated successfully",
      profile: user.profile
    });
  } catch (err) {
    console.error("❌ Error updating profile:", err);
    res.status(500).json({ message: err.message });
  }
});

// Debug: Get all users with their profiles
router.get("/debug/all", async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }); // Exclude password field
    res.json({ 
      message: "All users retrieved",
      count: users.length,
      users: users
    });
  } catch (err) {
    console.error("Error fetching all users:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
