import { z } from "zod";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createProject,
  findProjectById,
  findStartupScore,
  listAgentRuns,
  listProjects,
  listReports,
  upsertAgentRun
} from "../services/repository.js";
import { agents } from "../agents/agentRegistry.js";

const projectSchema = z.object({
  startupName: z.string().min(2),
  startupIdea: z.string().min(10),
  industry: z.string().optional(),
  targetUsers: z.string().optional(),
  country: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional()
});

export const createProjectController = asyncHandler(async (req, res) => {
  const input = projectSchema.parse(req.body);
  const project = await createProject({ ...input, userId: req.user.id });

  await Promise.all(
    agents.map((agent) =>
      upsertAgentRun(project.id, agent.id, {
        name: agent.name,
        status: "Pending",
        outputFile: agent.outputFile,
        runtimeMs: 0,
        tokenUsage: 0
      })
    )
  );

  res.status(201).json({ project });
});

export const listProjectsController = asyncHandler(async (req, res) => {
  const projects = await listProjects(req.user.id);
  res.json({ projects });
});

export const getProjectController = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  const [runs, reports, score] = await Promise.all([
    listAgentRuns(project.id),
    listReports(project.id),
    findStartupScore(project.id)
  ]);

  res.json({ project, runs, reports, score });
});
