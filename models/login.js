const mongoose = require("mongoose");

const LoginSchema = new mongoose.Schema(
  {
    username: String,
    password: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Login", LoginSchema);
