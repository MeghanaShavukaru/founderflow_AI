export function calculateStartupScore(project, reports = []) {
  const text = `${project.startupIdea} ${project.industry} ${project.targetUsers} ${reports.map((r) => r.content).join(" ")}`;
  const lengthBoost = Math.min(18, Math.floor(text.length / 450));
  const budgetBoost = project.budget ? 7 : 0;
  const timelineBoost = project.timeline ? 5 : 0;
  const b2bBoost = /b2b|enterprise|business|saas/i.test(text) ? 6 : 0;
  const aiBoost = /ai|automation|agent|workflow/i.test(text) ? 5 : 0;

  const marketDemand = clamp(58 + lengthBoost + aiBoost);
  const competition = clamp(64 - (/crowded|commodity|red ocean/i.test(text) ? 12 : 0) + b2bBoost);
  const revenuePotential = clamp(55 + budgetBoost + b2bBoost + lengthBoost);
  const technicalFeasibility = clamp(70 - (/hardware|regulated|medical|banking/i.test(text) ? 10 : 0) + timelineBoost);
  const executionComplexity = clamp(62 - (/multi-country|enterprise sales|marketplace/i.test(text) ? 8 : 0));
  const overall = Math.round(
    (marketDemand + competition + revenuePotential + technicalFeasibility + executionComplexity) / 5
  );

  return {
    marketDemand,
    competition,
    revenuePotential,
    technicalFeasibility,
    executionComplexity,
    overall
  };
}

function clamp(value) {
  return Math.max(0, Math.min(100, Math.round(value)));
}
