import express from "express";
import { getRecruiterStats, getCandidateStats, getSystemActivity } from "../controllers/analytics.controller.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/recruiter", protect, getRecruiterStats);
router.get("/candidate", protect, getCandidateStats);
router.get("/activity", protect, getSystemActivity);

export default router;
