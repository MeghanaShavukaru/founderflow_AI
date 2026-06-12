import mongoose from "mongoose";

const agentRunSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, index: true },
    agentId: { type: String, required: true },
    name: String,
    status: { type: String, default: "Pending" },
    runtimeMs: { type: Number, default: 0 },
    tokenUsage: { type: Number, default: 0 },
    output: String,
    outputFile: String,
    error: String
  },
  { timestamps: true }
);

export const AgentRun = mongoose.models.AgentRun || mongoose.model("AgentRun", agentRunSchema);
