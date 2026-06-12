import mongoose from "mongoose";

const startupScoreSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, index: true },
    marketDemand: Number,
    competition: Number,
    revenuePotential: Number,
    technicalFeasibility: Number,
    executionComplexity: Number,
    overall: Number
  },
  { timestamps: true }
);

export const StartupScore =
  mongoose.models.StartupScore || mongoose.model("StartupScore", startupScoreSchema);
