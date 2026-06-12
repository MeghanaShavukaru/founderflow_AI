import mongoose from "mongoose";

const boardroomSessionSchema = new mongoose.Schema(
  {
    projectId: { type: String, required: true, index: true },
    question: String,
    messages: [
      {
        role: String,
        content: String
      }
    ],
    consensus: String
  },
  { timestamps: true }
);

export const BoardroomSession =
  mongoose.models.BoardroomSession || mongoose.model("BoardroomSession", boardroomSessionSchema);
