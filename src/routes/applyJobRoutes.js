const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
//const upload = require("../middlewares/multer")
const cloudinaryUpload = require("../middlewares/cloudinaryMulter");
const {
  applyToJob,
  appliedJobs,
  getApplicationForJob,
  updateApllicationStatus,
  deleteApplication,
} = require("../controllers/applicationsController");

//using cloudinary for resume storage(resume)
//To switch to local storage replace cloudinary upload with multer uplaod 

//router.post("/apply/:jobid", authMiddleware, upload.single("resume"), applyToJob);to save resume in local storage
router.post(
  "/apply/:jobid",
  authMiddleware,
  cloudinaryUpload.single("resume"),
  applyToJob
); //to save resume on cloud //done
router.get("/myjobs", authMiddleware, appliedJobs);//done
router.get("/job/:jobId", authMiddleware, getApplicationForJob);//done
router.put(
  "/updatestatus/:applicationId",
  authMiddleware,
  updateApllicationStatus
);//done
router.delete("/delete/:applicationId", authMiddleware, deleteApplication);//done

module.exports = router;
