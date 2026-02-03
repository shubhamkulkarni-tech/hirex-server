import express from "express";
import { applyJob, getJobApplications, getMyApplications, updateApplicationStatus, getRecruiterInterviews } from "../controllers/application.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/apply/:jobId", protect, applyJob);
router.get("/job/:jobId", protect, getJobApplications); // For Recruiter
router.get("/my-applications", protect, getMyApplications); // For Candidate
router.get("/interviews/recruiter", protect, getRecruiterInterviews); // For Recruiter Dashboard
router.put("/:id/status", protect, updateApplicationStatus); // Update Status

export default router;
