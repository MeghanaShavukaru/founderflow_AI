import { asyncHandler } from "../utils/asyncHandler.js";
import { createBoardroomSession, findProjectById, listBoardroomSessions } from "../services/repository.js";

const roles = [
  { role: "CEO Agent", angle: "strategic focus, sequencing, and customer urgency" },
  { role: "CTO Agent", angle: "technical feasibility, architecture, and delivery risk" },
  { role: "CFO Agent", angle: "unit economics, runway, and pricing discipline" },
  { role: "CMO Agent", angle: "positioning, channels, and adoption loops" },
  { role: "VC Agent", angle: "venture scale, defensibility, and fundability" }
];

export const createBoardroom = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  const question = String(req.body.question || "What is the best next strategic move?");
  const messages = roles.map(({ role, angle }) => ({
    role,
    content: `${role} view: For "${question}", evaluate ${angle}. For ${project.startupName}, the answer should stay anchored to ${project.targetUsers || "the initial customer segment"} and prove demand before scaling.`
  }));

  const consensus = [
    `Consensus for ${project.startupName}: pursue the option only if it sharpens the initial wedge, improves revenue clarity, and can be tested within ${project.timeline || "a short validation cycle"}.`,
    "Next step: run a small validation sprint with success metrics, customer interviews, and a measurable purchase signal."
  ].join(" ");

  const session = await createBoardroomSession({ projectId: project.id, question, messages, consensus });
  res.status(201).json({ session });
});

export const listBoardroom = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  const sessions = await listBoardroomSessions(project.id);
  res.json({ sessions });
});
