
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  getStudentProfile,
  updateStudentProfile,
  uploadResume,
  getResume,
  downloadResume
} = require("../controllers/studentController");

// Authentication Middleware
const protect = require("../middleware/authMiddleware");

// Multer Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1000000);

    cb(
      null,
      uniqueName + path.extname(file.originalname).toLowerCase()
    );
  }
});

// Allowed File Types
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF and Word resumes are allowed"));
  }
};

// Multer Upload Configuration
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

// Student Profile Routes (Protected)
router.get("/profile", protect, getStudentProfile);
router.patch("/profile", protect, updateStudentProfile);

// Resume Routes (Protected)
router.post(
  "/resume",
  protect,
  upload.single("resume"),
  uploadResume
);

router.get("/resume", protect, getResume);

router.get("/resume/download", protect, downloadResume);

// Multer Error Handler
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        message: "Resume size must not exceed 5 MB"
      });
    }
  }

  if (error.message === "Only PDF and Word resumes are allowed") {
    return res.status(400).json({
      message: error.message
    });
  }

  next(error);
});

module.exports = router;
