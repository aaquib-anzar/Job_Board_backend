const express = require("express")
const {createJob, getJobs, getJobById, deleteJobById, updateJob, jobPosted } = require("../controllers/jobController")
const router = express.Router()
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/createjob",authMiddleware,createJob)//done
router.get("/getjobs", getJobs);//done
router.get("/getjob/:id", getJobById);//done
router.get("/postedjobs", authMiddleware, jobPosted);//done
router.put("/updatejob/:id",authMiddleware, updateJob);//done
router.delete("/deletejob/:id",authMiddleware, deleteJobById);//done


module.exports = router