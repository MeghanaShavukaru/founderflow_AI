import { asyncHandler } from "../utils/asyncHandler.js";
import { agents, findAgent } from "../agents/agentRegistry.js";
import { generateAgentOutput } from "../services/agentService.js";
import { calculateStartupScore } from "../services/scoreService.js";
import {
  findProjectById,
  listReports,
  updateProject,
  upsertAgentRun,
  upsertReport,
  upsertStartupScore
} from "../services/repository.js";

export const getWorkflow = asyncHandler(async (_req, res) => {
  res.json({ agents });
});

export const runAgent = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);
  const agent = findAgent(req.params.agentId);

  if (!project || !agent) {
    return res.status(404).json({ message: "Project or agent not found" });
  }

  const startedAt = Date.now();
  await upsertAgentRun(project.id, agent.id, { name: agent.name, status: "Running", outputFile: agent.outputFile });

  const priorReports = await listReports(project.id);
  const output = await generateAgentOutput(agent, project, priorReports);
  const runtimeMs = Date.now() - startedAt;
  const tokenUsage = Math.ceil(output.length / 4);

  const run = await upsertAgentRun(project.id, agent.id, {
    name: agent.name,
    status: "Completed",
    output,
    outputFile: agent.outputFile,
    runtimeMs,
    tokenUsage
  });

  const report = await upsertReport(project.id, agent.id, {
    title: agent.name,
    filename: agent.outputFile,
    format: "markdown",
    content: output
  });

  const reports = await listReports(project.id);
  const score = calculateStartupScore(project, reports);
  await upsertStartupScore(project.id, score);
  await updateProject(project.id, { status: "Awaiting approval", startupScore: score.overall });

  res.json({ run, report, score });
});

export const approveAgent = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);
  const agentIndex = agents.findIndex((agent) => agent.id === req.params.agentId);

  if (!project || agentIndex === -1) {
    return res.status(404).json({ message: "Project or agent not found" });
  }

  await upsertAgentRun(project.id, agents[agentIndex].id, { status: "Approved" });

  const nextIndex = agentIndex + 1;
  const done = nextIndex >= agents.length;
  const updated = await updateProject(project.id, {
    currentAgentIndex: nextIndex,
    status: done ? "Completed" : "Ready for next agent"
  });

  res.json({ project: updated, nextAgent: agents[nextIndex] || null });
});

export const editAgentOutput = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);
  const agent = findAgent(req.params.agentId);

  if (!project || !agent) {
    return res.status(404).json({ message: "Project or agent not found" });
  }

  const content = String(req.body.content || "");
  const run = await upsertAgentRun(project.id, agent.id, { status: "Completed", output: content });
  const report = await upsertReport(project.id, agent.id, {
    title: agent.name,
    filename: agent.outputFile,
    format: "markdown",
    content
  });

  res.json({ run, report });
});

export const runAutoWorkflow = asyncHandler(async (req, res) => {
  const project = await findProjectById(req.params.projectId, req.user.id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  await updateProject(project.id, { autoMode: true, status: "Running" });
  const completed = [];

  for (const agent of agents) {
    const startedAt = Date.now();
    await upsertAgentRun(project.id, agent.id, { name: agent.name, status: "Running", outputFile: agent.outputFile });
    const priorReports = await listReports(project.id);
    const output = await generateAgentOutput(agent, project, priorReports);
    const run = await upsertAgentRun(project.id, agent.id, {
      name: agent.name,
      status: "Approved",
      output,
      outputFile: agent.outputFile,
      runtimeMs: Date.now() - startedAt,
      tokenUsage: Math.ceil(output.length / 4)
    });
    await upsertReport(project.id, agent.id, {
      title: agent.name,
      filename: agent.outputFile,
      format: "markdown",
      content: output
    });
    completed.push(run);
  }

  const reports = await listReports(project.id);
  const score = calculateStartupScore(project, reports);
  await upsertStartupScore(project.id, score);
  const updated = await updateProject(project.id, {
    autoMode: false,
    status: "Completed",
    currentAgentIndex: agents.length,
    startupScore: score.overall
  });

  res.json({ project: updated, runs: completed, reports, score });
});
