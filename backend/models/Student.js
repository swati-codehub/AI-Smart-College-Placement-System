
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    // Link Student with authenticated User
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    rollNumber: {
      type: String,
      unique: true,
      sparse: true,
    },

    phone: {
      type: String,
    },

    branch: {
      type: String,
    },

    course: {
      type: String,
    },

    graduationYear: {
      type: Number,
    },

    skills: {
      type: [
        {
          name: {
            type: String,
            required: true,
            trim: true,
          },
          category: {
            type: String,
            enum: ["technical", "soft"],
            required: true,
          },
        },
      ],
      default: [],
    },

    resume: {
      fileName: String,
      fileUrl: String,
      uploadedAt: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", studentSchema);
