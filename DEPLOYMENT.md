# Deploying AI Venture Studio to Vercel

This repo is configured for Vercel with:

- Vite frontend output from `client/dist`
- Express API served through `api/index.js`
- Rewrites that send `/api/*` requests to the serverless Express app

## Required Vercel Environment Variables

Set these in Vercel Project Settings -> Environment Variables:

```bash
JWT_SECRET=use-a-long-random-secret
MONGODB_URI=mongodb+srv://...
CLIENT_ORIGIN=https://your-vercel-app.vercel.app
```

Optional:

```bash
OLLAMA_BASE_URL=
OLLAMA_MODEL=llama3
TAVILY_API_KEY=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=AI Venture Studio <noreply@example.com>
```

Do not set `VITE_API_URL` on Vercel unless your API is hosted on a separate domain. The client automatically uses same-origin `/api`.

## Important Notes

- For local development, the server can use in-memory storage.
- For Vercel, use MongoDB Atlas or another hosted MongoDB. Serverless memory does not persist between requests.
- Local Ollama usually will not be reachable from Vercel. The app still works with deterministic fallback agent output unless you configure a reachable hosted Ollama-compatible endpoint.

## Deploy Steps

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the default install/build commands from `vercel.json`.
4. Add the environment variables above.
5. Deploy.

After deployment:

- App URL: `https://your-vercel-app.vercel.app`
- API health: `https://your-vercel-app.vercel.app/health`
