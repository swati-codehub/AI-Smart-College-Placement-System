
const Student = require("../models/Student");
const User = require("../models/User");
const fs = require("fs");
const path = require("path");

// Find or Create Student Profile
const getOrCreateStudent = async (userId) => {
  const user = await User.findById(userId).select(
    "name email rollNumber"
  );

  if (!user) {
    return null;
  }

  const student = await Student.findOneAndUpdate(
    { userId: user._id },
    {
      $setOnInsert: {
        userId: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );

  return student;
};

// GET Student Profile
const getStudentProfile = async (req, res) => {
  try {
    const student = await getOrCreateStudent(req.user.id);

    if (!student) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error fetching profile",
      error: error.message,
    });
  }
};

// UPDATE Student Profile
const updateStudentProfile = async (req, res) => {
  try {
    const allowedFields = [
      "phone",
      "branch",
      "course",
      "graduationYear",
      "skills",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid profile fields provided",
      });
    }

    if (updates.skills !== undefined) {
      if (!Array.isArray(updates.skills)) {
        return res.status(400).json({
          message: "Skills must be an array",
        });
      }

      const invalidSkill = updates.skills.some((skill) => {
        return (
          !skill ||
          typeof skill.name !== "string" ||
          !skill.name.trim() ||
          !["technical", "soft"].includes(skill.category)
        );
      });

      if (invalidSkill) {
        return res.status(400).json({
          message: "Each skill must have a name and valid category",
        });
      }
    }

    // Ensure Student Profile Exists
    const existingStudent = await getOrCreateStudent(req.user.id);

    if (!existingStudent) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const student = await Student.findOneAndUpdate(
      { userId: req.user.id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      message: "Profile updated successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error updating profile",
      error: error.message,
    });
  }
};

// UPLOAD / REPLACE Resume
const uploadResume = async (req, res) => {
  let newFilePath;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a resume",
      });
    }

    newFilePath = req.file.path;

    const user = await User.findById(req.user.id);

    if (!user) {
      await fs.promises.unlink(newFilePath).catch(() => {});

      return res.status(404).json({
        message: "User not found",
      });
    }

    let student = await Student.findOne({
      userId: user._id,
    });

    if (!student) {
      student = new Student({
        userId: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
      });
    }

    const oldFileUrl = student.resume?.fileUrl;

    student.resume = {
      fileName: req.file.originalname,
      fileUrl: `/uploads/${req.file.filename}`,
      uploadedAt: new Date(),
    };

    await student.save();

    if (oldFileUrl) {
      const oldFileName = path.basename(oldFileUrl);

      const oldFilePath = path.join(
        __dirname,
        "..",
        "uploads",
        oldFileName
      );

      await fs.promises.unlink(oldFilePath).catch((error) => {
        if (error.code !== "ENOENT") {
          console.error("Old resume cleanup failed:", error.message);
        }
      });
    }

    return res.status(200).json({
      message: "Resume uploaded successfully",
      resume: student.resume,
    });

  } catch (error) {
    if (newFilePath) {
      await fs.promises.unlink(newFilePath).catch(() => {});
    }

    return res.status(500).json({
      message: "Resume upload failed",
      error: error.message,
    });
  }
};

// GET Resume
const getResume = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id,
    });

    if (!student || !student.resume?.fileUrl) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      message: "Resume fetched successfully",
      resume: student.resume,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Error fetching resume",
      error: error.message,
    });
  }
};

// VIEW / DOWNLOAD Resume
const downloadResume = async (req, res) => {
  try {
    const student = await Student.findOne({
      userId: req.user.id,
    });

    if (!student || !student.resume?.fileUrl) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    const fileName = path.basename(student.resume.fileUrl);

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      fileName
    );

    await fs.promises.access(filePath);

    return res.download(filePath, student.resume.fileName);

  } catch (error) {
    if (error.code === "ENOENT") {
      return res.status(404).json({
        message: "Resume file not found",
      });
    }

    return res.status(500).json({
      message: "Unable to download resume",
      error: error.message,
    });
  }
};

// EXPORT CONTROLLERS
module.exports = {
  getStudentProfile,
  updateStudentProfile,
  uploadResume,
  getResume,
  downloadResume,
};
