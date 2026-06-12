export async function researchContext(project) {
  if (!process.env.TAVILY_API_KEY) {
    return [
      `Industry signal: ${project.industry || "target industry"} buyers increasingly expect fast onboarding and clear ROI.`,
      `Country context: ${project.country || "target market"} launch should validate pricing sensitivity early.`,
      "Fallback research mode is active because Tavily is not configured."
    ];
  }

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: process.env.TAVILY_API_KEY,
        query: `${project.startupIdea} ${project.industry} market competitors`,
        max_results: 5
      })
    });
    const data = await response.json();
    return (data.results || []).map((result) => `${result.title}: ${result.content}`);
  } catch {
    return ["External search failed; using internal planning heuristics."];
  }
}
