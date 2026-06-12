import nodemailer from "nodemailer";
import { projectMarkdown, projectPdfBuffer } from "./exportService.js";

export async function sendReportEmail({ email, project, reports, score }) {
  if (!process.env.SMTP_HOST) {
    return { skipped: true, message: "SMTP is not configured. Email was not sent." };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS
        }
      : undefined
  });

  const markdown = projectMarkdown(project, reports, score);
  const pdf = await projectPdfBuffer(project, reports, score);

  await transporter.sendMail({
    from: process.env.SMTP_FROM || "AI Venture Studio <noreply@example.com>",
    to: email,
    subject: `${project.startupName} venture blueprint`,
    text: `Attached are the venture blueprint files for ${project.startupName}.`,
    attachments: [
      { filename: `${project.startupName}-blueprint.md`, content: markdown },
      { filename: `${project.startupName}-blueprint.pdf`, content: pdf }
    ]
  });

  return { skipped: false, message: "Email sent." };
}
