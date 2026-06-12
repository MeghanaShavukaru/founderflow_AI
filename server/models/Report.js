import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, index: true },
    agentId: String,
    title: String,
    filename: String,
    format: { type: String, default: "markdown" },
    content: String
  },
  { timestamps: true }
);

export const Report = mongoose.models.Report || mongoose.model("Report", reportSchema);
