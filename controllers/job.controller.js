import Job from "../models/Job.js";
import ActivityLog from "../models/ActivityLog.js";

// Create a new job
export const createJob = async (req, res) => {
    try {
        const { title, company, description, requirements, salary, location, jobType, deadline, workMode, experienceLevel } = req.body;

        const newJob = new Job({
            title,
            company,
            description,
            requirements,
            salary,
            location,
            jobType,
            deadline,
            workMode,
            experienceLevel,
            recruiterId: req.user.id, // Assumes auth middleware populates req.user
        });

        const savedJob = await newJob.save();

        // LOG ACTION
        await ActivityLog.create({
            user: req.user.id,
            action: `Posted new requisition: ${title}`,
            entityType: "Job",
            entityId: savedJob._id
        });

        res.status(201).json(savedJob);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all jobs (with optional filters)
export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 }).populate("recruiterId", "name email");
        res.status(200).json(jobs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get jobs posted by the logged-in recruiter
export const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ recruiterId: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(jobs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get single job by ID
export const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate("recruiterId", "name email");
        if (!job) return res.status(404).json({ message: "Job not found" });
        res.status(200).json(job);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// Update a Job
export const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) return res.status(404).json({ message: "Job not found" });

        // Ensure user is the recruiter who posted the job
        if (job.recruiterId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to update this job" });
        }

        const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json(updatedJob);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete a Job
export const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) return res.status(404).json({ message: "Job not found" });

        // Ensure user is the recruiter who posted the job
        if (job.recruiterId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to delete this job" });
        }

        await Job.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Job deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
