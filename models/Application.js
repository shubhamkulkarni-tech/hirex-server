import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        job: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true,
        },
        candidate: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        resume: {
            type: String, // URL to resume
            required: false, // Optional for now, or true if upload is mandatory
        },
        status: {
            type: String,
            enum: ["applied", "screening", "interview", "offer", "rejected", "accepted"],
            default: "applied",
        },
        interviewDate: {
            type: Date,
            required: false,
        },
        interviewLink: {
            type: String,
            required: false,
        },
        interviewNotes: {
            type: String,
            required: false,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Application", applicationSchema);
