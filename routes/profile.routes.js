import express from "express";
import {
  createProfile,
  getProfile,
  updateProfile,
  deleteProfile,
} from "../controllers/profile.controller.js";

import protect from "../middleware/auth.middleware.js";

const router = express.Router();

// CRUD Routes
router
  .route("/")
  .post(protect, createProfile); // Create new profile

router
  .route("/:id")
  .get(protect, getProfile)     // Get profile by ID
  .put(protect, updateProfile)   // Update profile by ID
  .delete(protect, deleteProfile); // Delete profile by ID

export default router;