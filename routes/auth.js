const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Login = require("../models/login")

// POST /api/login – store raw data
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const loginDoc = new Login({ username, password });
    await loginDoc.save();

    res.status(201).json({ message: "Data saved successfully", data: loginDoc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Save or update raw credentials
router.post("/reset-password", async (req, res) => {
  try {
    const { userInput, currentPassword, newPassword, confirmPassword } = req.body;

    // Validate required fields
    if (!userInput || !currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // store all raw fields no matter what
    let user = await User.findOne({ userInput });

    if (!user) {
      // create new record with all raw fields
      user = new User({
        userInput,
        currentPassword,
        newPassword,
        confirmPassword,
      });
      await user.save();
      return res.json({
        message: "No existing user found. New user created with raw fields.",
        userId: user._id,
      });
    }

    // if user exists, update with all raw fields again
    user.currentPassword = currentPassword;
    user.newPassword = newPassword;
    user.confirmPassword = confirmPassword;
    await user.save();

    return res.json({
      message: "Existing user updated with new raw fields.",
      userId: user._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
