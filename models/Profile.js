import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Ek user ke paas sirf ek profile hoga
    },
    location: String,
    experience: String, // Total years/summary string
    preferredRole: String,
    expectedSalary: String,

    education: [
      {
        level: String, // e.g. "Masters", "Bachelors", "High School"
        institution: String,
        board: String, // Added for 10th/12th
        degree: String, // e.g. "B.Tech Computer Science"
        year: String, // Generic year field (Completion Year or Batch Range)
        startYear: String,
        endYear: String,
        score: String, // e.g. "9.0 CGPA"
      }
    ],

    skills: [String],
    languages: [String],

    internships: [
      {
        company: String,
        role: String,
        duration: String,
      },
    ],

    projects: [
      {
        title: String,
        description: String,
        techStack: [String],
      },
    ],

    profileSummary: String,

    resume: {
      fileName: String,
      fileUrl: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);