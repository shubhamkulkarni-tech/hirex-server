// CHANGE: Use 'import' instead of 'require'
import Candidate from '../models/Candidate.js'; 

// @desc    Get Candidate Profile
// @route   GET /api/candidates/:id
// CHANGE: Use 'export const' instead of 'exports.'
export const getCandidateProfile = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }
    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update Candidate Profile
// @route   PUT /api/candidates/:id
// CHANGE: Use 'export const' instead of 'exports.'
export const updateCandidateProfile = async (req, res) => {
  try {
    const { name, role, location, bio, skills, experience, education } = req.body;
    
    const candidate = await Candidate.findById(req.params.id);
    
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }

    // Update fields
    candidate.name = name || candidate.name;
    candidate.role = role || candidate.role;
    candidate.location = location || candidate.location;
    candidate.bio = bio || candidate.bio;
    candidate.skills = skills || candidate.skills;
    
    if(experience) candidate.experience = experience;
    if(education) candidate.education = education;

    const updatedCandidate = await candidate.save();
    res.status(200).json(updatedCandidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};