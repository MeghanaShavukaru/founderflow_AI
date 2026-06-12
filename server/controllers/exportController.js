import { asyncHandler } from "../utils/asyncHandler.js";
import { projectJson, projectMarkdown, projectPdfBuffer } from "../services/exportService.js";
import { sendReportEmail } from "../services/emailService.js";
import { findProjectById, findStartupScore, listReports } from "../services/repository.js";

async function loadBundle(req, res) {
  const project = await findProjectById(req.params.projectId, req.user.id);

  if (!project) {
    res.status(404).json({ message: "Project not found" });
    return null;
  }

  const [reports, score] = await Promise.all([listReports(project.id), findStartupScore(project.id)]);
  return { project, reports, score };
}

export const downloadExport = asyncHandler(async (req, res) => {
  const bundle = await loadBundle(req, res);
  if (!bundle) return;

  const { project, reports, score } = bundle;
  const format = req.params.format;
  const basename = project.startupName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "venture-blueprint";

  if (format === "json") {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", `attachment; filename="${basename}.json"`);
    return res.send(projectJson(project, reports, score));
  }

  if (format === "pdf") {
    const pdf = await projectPdfBuffer(project, reports, score);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${basename}.pdf"`);
    return res.send(pdf);
  }

  res.setHeader("Content-Type", "text/markdown");
  res.setHeader("Content-Disposition", `attachment; filename="${basename}.md"`);
  res.send(projectMarkdown(project, reports, score));
});

export const emailExport = asyncHandler(async (req, res) => {
  const bundle = await loadBundle(req, res);
  if (!bundle) return;

  const result = await sendReportEmail({ email: req.body.email, ...bundle });
  res.json(result);
});
