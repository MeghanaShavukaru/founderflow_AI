import { useAuthStore } from "../store/authStore.js";

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "/api" : "http://localhost:4000/api");

async function request(path, options = {}) {
  const token = useAuthStore.getState().token;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || "Request failed");
  }

  return response.json();
}

export const api = {
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  projects: () => request("/projects"),
  createProject: (body) => request("/projects", { method: "POST", body: JSON.stringify(body) }),
  project: (id) => request(`/projects/${id}`),
  workflow: () => request("/workflows"),
  runAgent: (projectId, agentId) => request(`/workflows/${projectId}/run/${agentId}`, { method: "POST" }),
  approveAgent: (projectId, agentId) => request(`/workflows/${projectId}/approve/${agentId}`, { method: "POST" }),
  editAgent: (projectId, agentId, content) =>
    request(`/workflows/${projectId}/edit/${agentId}`, { method: "PATCH", body: JSON.stringify({ content }) }),
  autoWorkflow: (projectId) => request(`/workflows/${projectId}/auto`, { method: "POST" }),
  boardroom: (projectId) => request(`/boardroom/${projectId}`),
  createBoardroom: (projectId, question) =>
    request(`/boardroom/${projectId}`, { method: "POST", body: JSON.stringify({ question }) }),
  analytics: () => request("/analytics"),
  memory: (q) => request(`/memory/search?q=${encodeURIComponent(q)}`),
  emailExport: (projectId, email) =>
    request(`/exports/${projectId}/email`, { method: "POST", body: JSON.stringify({ email }) }),
  exportUrl: (projectId, format) => `${API_URL}/exports/${projectId}/${format}`
};

export async function downloadExport(projectId, format) {
  const token = useAuthStore.getState().token;
  const response = await fetch(api.exportUrl(projectId, format), {
    headers: { Authorization: `Bearer ${token}` }
  });
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `venture-blueprint.${format === "markdown" ? "md" : format}`;
  a.click();
  URL.revokeObjectURL(url);
}
