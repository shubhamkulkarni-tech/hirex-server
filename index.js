import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import profileRoutes from "./routes/profile.routes.js"; // Ensure filename matches this import
import candidateRoute from "./routes/candidateRoutes.js";
import jobRoutes from "./routes/job.routes.js";
import applicationRoutes from "./routes/application.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";

dotenv.config();
connectDB();

const app = express();

// CONFIGURE CORS
// CONFIGURE CORS
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "http://localhost:5174",
  "https://hirex.wordlanetech.com", // Production Domain
  "http://hirex.wordlanetech.com",
  process.env.CLIENT_URL
].filter(Boolean); // Remove undefined if env var is missing

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      // For development, you might want to allow all, but for production be strict
      // return callback(null, true); 
      // For now, let's Stick to the allowed list or allow if it matches a regex if needed
      if (allowedOrigins.includes(origin)) return callback(null, true);

      return callback(new Error('The CORS policy for this site does not allow access from the specified Origin.'));
    }
    return callback(null, true);
  },
  credentials: true
}));

app.use(express.json());

// MOUNT ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/profiles", profileRoutes); // <--- CHANGED TO /api/profiles (plural)
app.use("/api/candidates", candidateRoute);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("HireX API running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);