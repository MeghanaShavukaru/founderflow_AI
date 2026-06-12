import { v4 as uuid } from "uuid";
import { databaseMode } from "../config/database.js";
import { User } from "../models/User.js";
import { Project } from "../models/Project.js";
import { AgentRun } from "../models/AgentRun.js";
import { Report } from "../models/Report.js";
import { BoardroomSession } from "../models/BoardroomSession.js";
import { StartupScore } from "../models/StartupScore.js";

const memory = {
  users: [],
  projects: [],
  agentRuns: [],
  reports: [],
  boardroomSessions: [],
  startupScores: []
};

function now() {
  return new Date().toISOString();
}

function clean(doc) {
  if (!doc) return null;
  const value = doc.toObject ? doc.toObject() : doc;
  return { ...value, id: value.id || String(value._id) };
}

function makeRecord(data) {
  return { id: uuid(), ...data, createdAt: now(), updatedAt: now() };
}

export async function createUser(data) {
  if (databaseMode === "mongo") return clean(await User.create(data));
  const record = makeRecord(data);
  memory.users.push(record);
  return record;
}

export async function findUserByEmail(email) {
  if (databaseMode === "mongo") return clean(await User.findOne({ email }).lean());
  return memory.users.find((user) => user.email === email) || null;
}

export async function findUserById(id) {
  if (databaseMode === "mongo") return clean(await User.findById(id).lean());
  return memory.users.find((user) => user.id === id) || null;
}

export async function createProject(data) {
  if (databaseMode === "mongo") return clean(await Project.create(data));
  const record = makeRecord({ status: "Draft", startupScore: 0, currentAgentIndex: 0, autoMode: false, ...data });
  memory.projects.push(record);
  return record;
}

export async function listProjects(userId) {
  if (databaseMode === "mongo") {
    const rows = await Project.find({ userId }).sort({ updatedAt: -1 }).lean();
    return rows.map(clean);
  }
  return memory.projects
    .filter((project) => project.userId === userId)
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
}

export async function findProjectById(id, userId) {
  if (databaseMode === "mongo") {
    return clean(await Project.findOne({ _id: id, userId }).lean());
  }
  return memory.projects.find((project) => project.id === id && project.userId === userId) || null;
}

export async function updateProject(id, patch) {
  if (databaseMode === "mongo") {
    return clean(await Project.findByIdAndUpdate(id, patch, { new: true }).lean());
  }
  const project = memory.projects.find((row) => row.id === id);
  if (!project) return null;
  Object.assign(project, patch, { updatedAt: now() });
  return project;
}

export async function createAgentRun(data) {
  if (databaseMode === "mongo") return clean(await AgentRun.create(data));
  const record = makeRecord(data);
  memory.agentRuns.push(record);
  return record;
}

export async function listAgentRuns(projectId) {
  if (databaseMode === "mongo") {
    const rows = await AgentRun.find({ projectId }).sort({ createdAt: 1 }).lean();
    return rows.map(clean);
  }
  return memory.agentRuns.filter((run) => run.projectId === projectId);
}

export async function findAgentRun(projectId, agentId) {
  if (databaseMode === "mongo") {
    return clean(await AgentRun.findOne({ projectId, agentId }).lean());
  }
  return memory.agentRuns.find((run) => run.projectId === projectId && run.agentId === agentId) || null;
}

export async function upsertAgentRun(projectId, agentId, data) {
  if (databaseMode === "mongo") {
    const row = await AgentRun.findOneAndUpdate({ projectId, agentId }, data, { upsert: true, new: true }).lean();
    return clean(row);
  }
  const existing = await findAgentRun(projectId, agentId);
  if (existing) {
    Object.assign(existing, data, { updatedAt: now() });
    return existing;
  }
  return createAgentRun({ projectId, agentId, ...data });
}

export async function createReport(data) {
  if (databaseMode === "mongo") return clean(await Report.create(data));
  const record = makeRecord(data);
  memory.reports.push(record);
  return record;
}

export async function listReports(projectId) {
  if (databaseMode === "mongo") {
    const rows = await Report.find({ projectId }).sort({ createdAt: 1 }).lean();
    return rows.map(clean);
  }
  return memory.reports.filter((report) => report.projectId === projectId);
}

export async function upsertReport(projectId, agentId, data) {
  if (databaseMode === "mongo") {
    const row = await Report.findOneAndUpdate({ projectId, agentId }, data, { upsert: true, new: true }).lean();
    return clean(row);
  }
  const existing = memory.reports.find((report) => report.projectId === projectId && report.agentId === agentId);
  if (existing) {
    Object.assign(existing, data, { updatedAt: now() });
    return existing;
  }
  return createReport({ projectId, agentId, ...data });
}

export async function createBoardroomSession(data) {
  if (databaseMode === "mongo") return clean(await BoardroomSession.create(data));
  const record = makeRecord(data);
  memory.boardroomSessions.push(record);
  return record;
}

export async function listBoardroomSessions(projectId) {
  if (databaseMode === "mongo") {
    const rows = await BoardroomSession.find({ projectId }).sort({ createdAt: -1 }).lean();
    return rows.map(clean);
  }
  return memory.boardroomSessions.filter((session) => session.projectId === projectId);
}

export async function upsertStartupScore(projectId, data) {
  if (databaseMode === "mongo") {
    const row = await StartupScore.findOneAndUpdate({ projectId }, data, { upsert: true, new: true }).lean();
    return clean(row);
  }
  const existing = memory.startupScores.find((score) => score.projectId === projectId);
  if (existing) {
    Object.assign(existing, data, { updatedAt: now() });
    return existing;
  }
  const record = makeRecord({ projectId, ...data });
  memory.startupScores.push(record);
  return record;
}

export async function findStartupScore(projectId) {
  if (databaseMode === "mongo") return clean(await StartupScore.findOne({ projectId }).lean());
  return memory.startupScores.find((score) => score.projectId === projectId) || null;
}

export async function allAgentRuns() {
  if (databaseMode === "mongo") {
    const rows = await AgentRun.find({}).lean();
    return rows.map(clean);
  }
  return memory.agentRuns;
}
