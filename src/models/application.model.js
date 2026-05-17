const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    resume: {
      type: String,
    },
    coverLetter: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"],
      default: "pending",
    },
    resumePublicId: {
      type: String,
    },
  },
  { timestamps: true },
);
// Prevent duplicate applications — one applicant can apply to a job only once
applicationSchema.index({ applicant: 1, job: 1 }, { unique: true });

const Application = mongoose.model("Application", applicationSchema);
module.exports = Application;
