import { agents } from "../agents/agentRegistry.js";
import { generateWithOllama } from "./llmService.js";
import { researchContext } from "./searchService.js";

export async function generateAgentOutput(agent, project, priorReports = []) {
  const context = await researchContext(project);
  const prompt = [
    `You are the ${agent.name} for AI Venture Studio.`,
    `Startup: ${project.startupName}`,
    `Idea: ${project.startupIdea}`,
    `Industry: ${project.industry}`,
    `Target users: ${project.targetUsers}`,
    `Country: ${project.country}`,
    `Budget: ${project.budget}`,
    `Timeline: ${project.timeline}`,
    `Responsibilities: ${agent.responsibilities.join(", ")}`,
    `Research context: ${context.join("\n")}`,
    `Prior reports: ${priorReports.map((report) => report.title).join(", ")}`,
    "Return concise investor-ready Markdown with headings, bullets, and concrete recommendations."
  ].join("\n");

  const ollama = await generateWithOllama(prompt);
  if (ollama) return ollama;

  return templateOutput(agent, project, context);
}

function templateOutput(agent, project, context) {
  const name = project.startupName;
  const idea = project.startupIdea;
  const users = project.targetUsers || "early adopters";
  const country = project.country || "the launch market";

  const common = [
    `# ${agent.name}: ${name}`,
    "",
    `**Startup idea:** ${idea}`,
    `**Primary users:** ${users}`,
    `**Launch market:** ${country}`,
    ""
  ];

  const sections = {
    market: [
      "## Market Size",
      "- TAM: Estimate the full spend around the problem category and adjacent workflow budget.",
      "- SAM: Narrow to reachable buyers in the selected geography and industry segment.",
      "- SOM: Target a focused first-year wedge through a niche with urgent pain.",
      "## Trends",
      ...context.map((item) => `- ${item}`),
      "## Recommendation",
      "- Validate willingness to pay with 10-15 discovery calls before heavy product build."
    ],
    competitor: [
      "## Competitive Landscape",
      "- Direct competitors solve the same workflow with mature product breadth.",
      "- Indirect competitors include spreadsheets, agencies, internal tools, and generic AI assistants.",
      "## Differentiation",
      "- Win through faster setup, sharper domain context, and clearer proof of ROI.",
      "## SWOT",
      "- Strength: focused positioning and AI-assisted execution.",
      "- Weakness: trust and distribution need early proof.",
      "- Opportunity: underserved teams want practical automation without complex implementation.",
      "- Threat: incumbents can bundle similar features."
    ],
    opportunity: [
      "## Market Gaps",
      "- Users need opinionated workflows rather than blank-canvas tools.",
      "- Teams want decision support, not only content generation.",
      "## Underserved Segments",
      `- ${users} with limited budget and high urgency.`,
      "- Operators who need repeatable outputs for investors, customers, or internal stakeholders.",
      "## Wedge",
      "- Start with one painful workflow, then expand into adjacent planning and execution modules."
    ],
    product: [
      "## Personas",
      `- Primary: ${users} seeking a faster path from idea to execution.`,
      "- Secondary: advisors, accelerators, and investors reviewing early-stage plans.",
      "## MVP",
      "- Guided intake, agent workflow, editable reports, export bundle, and project memory.",
      "## Priorities",
      "- P0: reliable workflow and exportable outputs.",
      "- P1: collaboration, approval history, and boardroom debates.",
      "- P2: integrations and benchmarking data."
    ],
    prd: [
      "## Objective",
      `Deliver a product that converts ${name} inputs into a credible execution blueprint.`,
      "## Functional Requirements",
      "- Create projects from structured startup intake.",
      "- Run agents with approval gates.",
      "- Store reports and expose exports.",
      "- Support semantic recall of historical work.",
      "## Non-Functional Requirements",
      "- Local-first AI configuration, resilient fallbacks, and auditable outputs."
    ],
    architecture: [
      "## System Design",
      "- React client communicates with an Express API.",
      "- MongoDB stores users, projects, reports, agent runs, messages, sessions, and scores.",
      "- LangGraph-style workflow orchestration runs agents sequentially with approval gates.",
      "- ChromaDB stores embeddings for report memory.",
      "## API Contracts",
      "- POST /api/projects creates a project.",
      "- POST /api/workflows/:projectId/run/:agentId runs an agent.",
      "- POST /api/workflows/:projectId/approve/:agentId approves an output.",
      "- GET /api/exports/:projectId/:format returns downloadable output."
    ],
    revenue: [
      "## Revenue Streams",
      "- Freemium workspace with paid export and collaboration limits.",
      "- Pro subscription for founders and consultants.",
      "- Accelerator and studio licenses.",
      "## Pricing",
      "- Starter: free limited projects.",
      "- Pro: monthly subscription for unlimited reports.",
      "- Team: per-seat collaboration and admin controls."
    ],
    financials: [
      "## Cost Forecast",
      "- Primary costs: hosting, vector storage, email delivery, support, and go-to-market.",
      "- Local Ollama support reduces variable LLM cost.",
      "## Revenue Forecast",
      "- Month 1-3: validate conversion from free to paid.",
      "- Month 4-6: expand acquisition through founder communities and accelerators.",
      "## Break-even",
      "- Break-even depends on subscription ARPA, support load, and organic acquisition efficiency."
    ],
    gtm: [
      "## Launch Plan",
      "- Run a closed beta with target users.",
      "- Publish teardown-style examples and investor blueprint samples.",
      "- Partner with accelerators, maker communities, and fractional operators.",
      "## Channels",
      "- Founder communities, LinkedIn, SEO templates, and referral loops.",
      "## Acquisition Strategy",
      "- Use generated reports as shareable artifacts that invite new users into the product."
    ],
    investor: [
      "## Investor Readiness",
      "- Strong if the wedge is narrow, pain is urgent, and distribution proof exists.",
      "## Risks",
      "- Output trust, competitive bundling, and limited proprietary data.",
      "## Mitigations",
      "- Add citations, approval history, customer proof, and benchmarking memory."
    ],
    pitch: [
      "## Pitch Deck",
      "1. Title and vision",
      "2. Problem",
      "3. Target users",
      "4. Current alternatives",
      "5. Solution",
      "6. Market size",
      "7. Product workflow",
      "8. Business model",
      "9. Go-to-market",
      "10. Competitive advantage",
      "11. Financial forecast",
      "12. Team needs",
      "13. Risks and mitigation",
      "14. Funding ask",
      "15. Closing narrative"
    ]
  };

  return [...common, ...(sections[agent.id] || [])].join("\n");
}

export function emptyWorkflowNodes() {
  return agents.map((agent) => ({
    agentId: agent.id,
    name: agent.name,
    status: "Pending",
    outputFile: agent.outputFile
  }));
}
