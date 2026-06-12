import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    startupName: { type: String, required: true },
    startupIdea: { type: String, required: true },
    industry: String,
    targetUsers: String,
    country: String,
    budget: String,
    timeline: String,
    status: { type: String, default: "Draft" },
    startupScore: { type: Number, default: 0 },
    currentAgentIndex: { type: Number, default: 0 },
    autoMode: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);
