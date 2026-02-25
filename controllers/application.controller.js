import Application from "../models/Application.js";
import Job from "../models/Job.js";
import ActivityLog from "../models/ActivityLog.js";

// Apply for a job
export const applyJob = async (req, res) => {
    try {
        const { jobId } = req.params;
        const { resume } = req.body; // URL to resume

        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: "Job not found" });

        // Check if already applied
        const existingApplication = await Application.findOne({
            job: jobId,
            candidate: req.user.id,
        });
        if (existingApplication) {
            return res.status(400).json({ message: "You have already applied for this job" });
        }

        const application = new Application({
            job: jobId,
            candidate: req.user.id,
            resume,
        });

        await application.save();

        // LOG ACTION
        await ActivityLog.create({
            user: req.user.id,
            action: `Applied for ${job.title}`,
            entityType: "Application",
            entityId: application._id
        });

        // Add candidate to job's applicant list (optional, but good for quick access)
        job.applicants.push(req.user.id);
        await job.save();

        res.status(201).json({ message: "Application submitted successfully", application });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get applications for a specific job (Recruiter only)
export const getJobApplications = async (req, res) => {
    try {
        const { jobId } = req.params;

        // Ensure the job belongs to the logged-in recruiter
        const job = await Job.findOne({ _id: jobId, recruiterId: req.user.id });
        if (!job) return res.status(403).json({ message: "Not authorized or job not found" });

        const applications = await Application.find({ job: jobId })
            .populate("candidate", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get applications of logged-in candidate
export const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user.id })
            .populate("job", "title company location status")
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all scheduled interviews for a recruiter across all their jobs
export const getRecruiterInterviews = async (req, res) => {
    try {
        // Find all jobs posted by this recruiter
        const myJobs = await Job.find({ recruiterId: req.user.id }).select('_id');
        const jobIds = myJobs.map(job => job._id);

        // Find applications for these jobs with status 'interview_scheduled'
        const interviews = await Application.find({
            job: { $in: jobIds },
            status: 'interview_scheduled'
        })
            .populate('candidate', 'name email profileId') // Populate candidate info
            .populate('job', 'title') // Populate job title
            .sort({ interviewDate: 1 }); // Sort by soonest interview

        res.status(200).json(interviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// Update application status (Recruiter only)
export const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const application = await Application.findById(id).populate('job');
        if (!application) return res.status(404).json({ message: "Application not found" });

        // Verify recruiter ownership
        const job = await Job.findOne({ _id: application.job._id, recruiterId: req.user.id });
        if (!job) return res.status(403).json({ message: "Not authorized to update this application" });

        application.status = status;

        if (status === 'interview_scheduled') {
            application.interviewDate = req.body.interviewDate;
            application.interviewLink = req.body.interviewLink;
            application.interviewNotes = req.body.interviewNotes;
        }

        await application.save();

        // LOG ACTION
        await ActivityLog.create({
            user: req.user.id,
            action: `Updated status to ${status} for ${application.job.title}`,
            entityType: "Application",
            entityId: application._id
        });

        res.status(200).json(application);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
