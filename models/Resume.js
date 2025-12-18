import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  fileUrl: String,
  jobId: mongoose.Schema.Types.ObjectId,
  atsScore: Number,
  missingKeywords: [String],
  suggestions: [String],
}, { timestamps: true });

export default mongoose.model("Resume", resumeSchema);
