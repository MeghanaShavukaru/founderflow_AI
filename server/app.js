import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import workflowRoutes from "./routes/workflowRoutes.js";
import boardroomRoutes from "./routes/boardroomRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import exportRoutes from "./routes/exportRoutes.js";
import memoryRoutes from "./routes/memoryRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
let databaseReady;

app.use(async (_req, _res, next) => {
  databaseReady ||= connectDatabase();
  await databaseReady;
  next();
});

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
    credentials: true
  })
);
app.use(express.json({ limit: "2mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "AI Venture Studio API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/workflows", workflowRoutes);
app.use("/api/boardroom", boardroomRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/exports", exportRoutes);
app.use("/api/memory", memoryRoutes);
app.use(errorHandler);

export default app;
