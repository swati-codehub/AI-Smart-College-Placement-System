const express = require("express");

const {
  registerStudent,
  loginStudent,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Student Registration API
router.post("/register", registerStudent);

// Student Login API
router.post("/login", loginStudent);

// Protected route - Verify logged-in student
router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Authentication successful.",
    user: req.user,
  });
});

module.exports = router;