const Application = require("../models/application.model");
const Job = require("../models/job.model");
const User = require("../models/user.model");
const deleteFromCloudinary = require("../lib/utils/deleteFromCloudinary");
const sendEmail = require("../lib/utils/sendMail");

const applyToJob = async (req, res) => {
  try {
    const { jobid } = req.params;
    const { coverLetter } = req.body;
    const { userId, name, email, role } = req.user;
    if (role === "employer") {
      return res
        .status(403)
        .json({ message: "Only applicant can apply for the jobs" });
    }
    const job = await Job.findById(jobid);
    if (!job) {
      return res.status(404).json({ message: "No job found." });
    }

    const existingApp = await Application.findOne({
      job: jobid,
      applicant: userId,
    });
    if (existingApp) {
      return res.status(400).json({ message: "Already applied to this job" });
    }
    const resumePath = req.file ? req.file.path : null;
    const resumePublicId = req.file ? req.file.filename : null;
    const application = new Application({
      applicant: userId,
      job: jobid,
      coverLetter,
      resume: resumePath,
      resumePublicId,
    });
    await application.save();
    const employer = await User.findById(job.postedBy);
    const applicant = await User.findById(req.user.userId);
    await sendEmail(
      employer.email,
      `New application for ${job.title}`,
      `${applicant.name} has applied for the job "${job.title}" at ${job.company}.`
    );
    const html = `
      <h2>Hi ${applicant.name || "Applicant"},</h2>
      <p>Thank you for applying to <strong>${job.title}</strong> at ${
      job.company
    }.</p>
      <p>We’ve received your application and will be in touch if there’s a good fit.</p>
      <br/>
      <p>Good luck!</p>
      <p>— The Job Board Team</p>
    `;

    await sendEmail(
      applicant.email,
      `Application Received for ${job.title}`,
      html
    );

    res
      .status(200)
      .json({ message: "Application submitted successfully", application });
  } catch (error) {
    console.error("Apply Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const appliedJobs = async (req, res) => {
  try {
    const { userId } = req.user;
    if (req.user.role === "employer") {
      return res
        .status(403)
        .json({ message: "Only applicant can view their applied jobs" });
    }
    const applications = await Application.find({ applicant: userId })
      .populate("job", "title company location jobType")
      .sort({ createdAt: -1 });

    res.status(200).json({ count: applications.length, applications });
  } catch (error) {
    console.error("Apply Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const getApplicationForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { userId, role } = req.user;

    if (role !== "employer") {
      return res
        .status(403)
        .json({ message: "Only employer can view applications for job" });
    }
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy.toString() !== userId) {
      return res.status(403).json({
        message: "You are not authorized to view applications for this job.",
      });
    }
    const applications = await Application.find({ job: jobId })
      .populate("applicant", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ count: applications.length, applications:applications });
  } catch (error) {
    console.error("get apply job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const updateApllicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;
    const { userId, role } = req.user;

    if (role !== "employer") {
      return res.status(403).json({
        message: "Only employer can accept or reject the application",
      });
    }
    const applications = await Application.findById(applicationId).populate(
      "job"
    );
    if (!applications) {
      return res.status(404).json({ message: "Application not found" });
    }
    if (applications.job.postedBy.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not authorized to update the status" });
    }
    const validStatuses = ["pending", "reviewed", "accepted", "rejected"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }
    applications.status = status;
    await applications.save();
    const applicantUser = await Application.findById(applicationId).populate(
      "applicant"
    );
    await sendEmail(
      applicantUser.applicant.email,
      `Your application status for ${applications.job.title} has been updated`,
      `The employer has updated the status of your application to: ${applications.status}`
    );
    res
      .status(200)
      .json({ message: "Application status updated"});
  } catch (error) {
    console.error("update job status Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { userId, role } = req.user;

    if (role !== "applicant") {
      return res
        .status(403)
        .json({ message: "Only applicant can delete their application." });
    }
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (application.applicant.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "You are not authorised to delete the application." });
    }
    if (application.resumePublicId) {
      await deleteFromCloudinary(application.resumePublicId);
    }
    await application.deleteOne();
    return res
      .status(200)
      .json({ message: "Application deleted successfully" });
  } catch (error) {
    console.error("delete application Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  applyToJob,
  appliedJobs,
  getApplicationForJob,
  updateApllicationStatus,
  deleteApplication,

};
