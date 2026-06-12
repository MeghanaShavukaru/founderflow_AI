# AI Venture Studio

AI Venture Studio is a full-stack MERN-style product that transforms startup ideas into investor-ready venture blueprints through a multi-agent AI workflow.

## Quick Start

```bash
npm install
npm run dev
```

Client: `http://localhost:5173`

Server: `http://localhost:4000`

The server works without MongoDB, Ollama, Tavily, ChromaDB, or email credentials by using local in-memory data and deterministic agent output. Configure those services in `server/.env` when available.

## Structure

- `client/` - React, Vite, TailwindCSS, Zustand, React Query, React Flow, Recharts.
- `server/` - Express API, Mongo-ready models, agent workflow services, exports, auth, analytics.

## Core Flows

1. Register or login.
2. Create a startup project.
3. Run the AI agent workflow.
4. Approve, regenerate, or edit each report.
5. View health score, analytics, reports, and exports.
6. Run boardroom debates with CEO, CTO, CFO, CMO, and VC agents.
