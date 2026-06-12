import PDFDocument from "pdfkit";

export function projectMarkdown(project, reports, score) {
  return [
    `# ${project.startupName} Venture Blueprint`,
    "",
    `**Idea:** ${project.startupIdea}`,
    `**Industry:** ${project.industry || "Not specified"}`,
    `**Target users:** ${project.targetUsers || "Not specified"}`,
    `**Country:** ${project.country || "Not specified"}`,
    `**Budget:** ${project.budget || "Not specified"}`,
    `**Timeline:** ${project.timeline || "Not specified"}`,
    `**Startup health score:** ${score?.overall ?? project.startupScore ?? 0}/100`,
    "",
    ...reports.flatMap((report) => [`---`, "", report.content, ""])
  ].join("\n");
}

export function projectJson(project, reports, score) {
  return JSON.stringify({ project, reports, score }, null, 2);
}

export function projectPdfBuffer(project, reports, score) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 50 });
    const chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));

    doc.fontSize(24).text(`${project.startupName} Venture Blueprint`, { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Idea: ${project.startupIdea}`);
    doc.text(`Industry: ${project.industry || "Not specified"}`);
    doc.text(`Startup health score: ${score?.overall ?? project.startupScore ?? 0}/100`);
    doc.addPage();

    reports.forEach((report, index) => {
      if (index > 0) doc.addPage();
      doc.fontSize(18).text(report.title);
      doc.moveDown();
      doc.fontSize(10).text(report.content, { lineGap: 3 });
    });

    doc.end();
  });
}
