import Job from "../models/Job.js";
import Application from "../models/Application.js";
import ActivityLog from "../models/ActivityLog.js";
import Profile from "../models/Profile.js";

// RECRUITER ANALYTICS
export const getRecruiterStats = async (req, res) => {
    try {
        const recruiterId = req.user.id;

        const jobs = await Job.find({ recruiterId });
        const jobIds = jobs.map(j => j._id);

        const activeJobs = jobs.filter(j => j.status === 'open').length;
        
        const applications = await Application.find({ job: { $in: jobIds } });
        const totalApplicants = applications.length;
        const pendingReview = applications.filter(a => a.status === 'applied' || a.status === 'screening').length;

        res.status(200).json({
            activeJobs,
            totalApplicants,
            pendingReview,
            efficiencyScore: 94 // Placeholder for baseline
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// CANDIDATE ANALYTICS
export const getCandidateStats = async (req, res) => {
    try {
        const candidateId = req.user.id;

        const applications = await Application.find({ candidate: candidateId });
        
        const pipeline = {
            applied: applications.filter(a => a.status === 'applied').length,
            screening: applications.filter(a => a.status === 'screening').length,
            interview: applications.filter(a => a.status === 'interview').length,
            offer: applications.filter(a => a.status === 'offer').length
        };

        const profile = await Profile.findOne({ user: candidateId });
        let profileStrength = 0;
        if (profile) {
            if (profile.location) profileStrength += 10;
            if (profile.experience) profileStrength += 15;
            if (profile.education?.length) profileStrength += 20;
            if (profile.skills?.length) profileStrength += 20;
            if (profile.resume?.fileUrl) profileStrength += 25;
            if (profile.profileSummary) profileStrength += 10;
        }

        res.status(200).json({
            pipeline,
            profileStrength: Math.min(profileStrength, 100),
            matchRate: 88 // Placeholder
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// SYSTEM ACTIVITY (Global for feeds)
export const getSystemActivity = async (req, res) => {
    try {
        const logs = await ActivityLog.find()
            .populate("user", "name")
            .sort({ createdAt: -1 })
            .limit(10);

        res.status(200).json(logs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
