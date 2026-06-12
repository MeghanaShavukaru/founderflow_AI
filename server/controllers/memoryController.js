import { asyncHandler } from "../utils/asyncHandler.js";
import { listProjects, listReports } from "../services/repository.js";

export const searchMemory = asyncHandler(async (req, res) => {
  const query = String(req.query.q || "").toLowerCase();
  const projects = await listProjects(req.user.id);
  const results = [];

  for (const project of projects) {
    const reports = await listReports(project.id);
    const haystack = `${project.startupName} ${project.startupIdea} ${project.industry} ${reports
      .map((report) => report.content)
      .join(" ")}`.toLowerCase();

    if (!query || haystack.includes(query)) {
      results.push({
        projectId: project.id,
        startupName: project.startupName,
        snippet: project.startupIdea,
        reportCount: reports.length
      });
    }
  }

  res.json({ results });
});
