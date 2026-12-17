const express = require("express");

const {
  registerStudent,
  loginStudent,
} = require("../controllers/authController");

const router = express.Router();

// Student Registration API
router.post("/register", registerStudent);

// Student Login API
router.post("/login", loginStudent);

module.exports = router;