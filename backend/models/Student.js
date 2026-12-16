
const mongoose = require("mongoose");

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

  rollNumber: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  phone: String,
  branch: String,
  course: String,
  graduationYear: Number,
  skills: [String]

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
