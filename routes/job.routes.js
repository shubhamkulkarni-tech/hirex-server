import express from "express";
import { createJob, getAllJobs, getMyJobs, getJobById, updateJob, deleteJob } from "../controllers/job.controller.js";
import protect from "../middleware/auth.middleware.js"; // Adjust path if needed

const router = express.Router();

router.post("/", protect, createJob);
router.get("/", getAllJobs);
router.get("/my-jobs", protect, getMyJobs);
router.get("/:id", getJobById);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

export default router;
