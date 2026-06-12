import { asyncHandler } from "../utils/asyncHandler.js";
import { allAgentRuns } from "../services/repository.js";

export const getAnalytics = asyncHandler(async (_req, res) => {
  const runs = await allAgentRuns();
  const total = runs.length;
  const completed = runs.filter((run) => ["Completed", "Approved"].includes(run.status)).length;
  const tokenUsage = runs.reduce((sum, run) => sum + (run.tokenUsage || 0), 0);
  const avgRuntime = total ? Math.round(runs.reduce((sum, run) => sum + (run.runtimeMs || 0), 0) / total) : 0;

  const agentUsage = Object.values(
    runs.reduce((acc, run) => {
      acc[run.name] ||= { name: run.name, runs: 0, tokens: 0 };
      acc[run.name].runs += 1;
      acc[run.name].tokens += run.tokenUsage || 0;
      return acc;
    }, {})
  );

  res.json({
    totalRuns: total,
    completionRate: total ? Math.round((completed / total) * 100) : 0,
    tokenUsage,
    avgRuntime,
    agentUsage
  });
});
