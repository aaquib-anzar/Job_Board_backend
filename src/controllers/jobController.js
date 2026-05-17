const Job = require("../models/job.model");

const createJob = async (req, res) => {
  try {
    const { title, company, location, description, salary, jobType, skills } =
      req.body;
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employer post jobs" });
    }

    if (!title || !company || !location || !description) {
      return res
        .status(400)
        .json({
          message: "Title, company, location and description are required",
        });
    }
    
    const job = new Job({
      title,
      company,
      location,
      description,
      salary,
      jobType,
      skills,
      postedBy: req.user.userId,
    });

    await job.save();

    res.status(201).json({ message: "Job created successfully" });
  } catch (error) {
    console.error("Create Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const getJobs = async (req, res) => {
  try {
    const { location, jobType, title } = req.query;
    // Build filter object dynamically
    const filter = {};

    if (location) {
      filter.location = { $regex: location.trim(), $options: "i" }; //i makes insensitive
    }
    if (jobType) {
      filter.jobType = jobType;
    }
    if (title) {
      filter.title = { $regex: title.trim(), $options: "i" };
    }

    /*if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
      ];
    }*/

    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .populate("postedBy", "name email role");
    res.status(200).json(jobs);
  } catch (error) {
    console.error("Get Jobs Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const getJobById = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate(
      "postedBy",
      "name email role",
    );

    if (!job) return res.status(404).josn({ message: "No job found!" });

    res.status(200).json(job);
  } catch (error) {
    console.error("Get Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const updateJob = async (req, res) => {
  try {
    const jobId = req.params.id;
    const updates = req.body;
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employer can update jobs" });
    }
    const updatedJob = await Job.findByIdAndUpdate(jobId, updates);
    if (!updatedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job updated", job: updatedJob });
  } catch (error) {
    console.error("Delete Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const deleteJobById = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.role !== "employer") {
      return res.status(403).json({ message: "Only employer can delete jobs" });
    }
    const job = await Job.findByIdAndDelete(id);

    if (!job) return res.status(404).josn({ message: "No job found!" });

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Delete Job Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};
const jobPosted = async (req, res) => {
  try {
    const { userId, role } = req.user;
    if (role === "applicant") {
      return res
        .status(403)
        .json({ message: "Only Employer can see their posted jobs." });
    }
    const jobs = await Job.find({ postedBy: userId }).sort({ createdAt: -1 });

    res.status(200).json({ jobs: jobs });
  } catch (error) {
    console.error("Job Posted Error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  deleteJobById,
  updateJob,
  jobPosted,
};
