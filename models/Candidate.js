import mongoose from 'mongoose';


const experienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  period: String,
  description: String,
}, { _id: true });

const educationSchema = new mongoose.Schema({
  school: String,
  degree: String,
  period: String,
}, { _id: true });

const candidateSchema = new mongoose.Schema({
  name: String,
  role: String,
  location: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  website: String,
  bio: String,
  avatar: String,
  skills: [String],
  experience: [experienceSchema],
  education: [educationSchema],
}, { timestamps: true });

// CHANGE: Use 'export default' instead of 'module.exports'
export default mongoose.model('Candidate', candidateSchema);