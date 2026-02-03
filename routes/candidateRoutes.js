import { Router } from 'express';
const router = Router();
import { getCandidateProfile, updateCandidateProfile } from '../controllers/candidateController.js';

// Define routes
router.route('/:id')
  .get(getCandidateProfile)
  .put(updateCandidateProfile);

export default router;