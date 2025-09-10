const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userInput: { type: String, required: true },          // raw input
  currentPassword: { type: String, required: true },    // raw current password
  newPassword: { type: String, required: true },        // raw new password
  confirmPassword: { type: String, required: true },    // raw confirm password
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
