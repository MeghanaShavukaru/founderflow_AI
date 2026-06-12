import { useState } from "react";
import { BarChart3, BrainCircuit, Plus, Search } from "lucide-react";
import { AuthPage } from "./pages/AuthPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { NewProjectPage } from "./pages/NewProjectPage.jsx";
import { ProjectPage } from "./pages/ProjectPage.jsx";
import { MemoryPage } from "./pages/MemoryPage.jsx";
import { AnalyticsPage } from "./pages/AnalyticsPage.jsx";
import { AppLayout } from "./layouts/AppLayout.jsx";
import { useAuthStore } from "./store/authStore.js";

export default function App() {
  const token = useAuthStore((state) => state.token);
  const [view, setView] = useState("dashboard");
  const [projectId, setProjectId] = useState("");

  if (!token) return <AuthPage />;

  const openProject = (id) => {
    setProjectId(id);
    setView("project");
  };

  return (
    <AppLayout view={view} setView={setView}>
      <MobileNav view={view} setView={setView} />
      {view === "dashboard" && <DashboardPage onOpen={openProject} onNew={() => setView("new")} />}
      {view === "new" && <NewProjectPage onCreated={openProject} />}
      {view === "project" && <ProjectPage projectId={projectId} onBack={() => setView("dashboard")} />}
      {view === "memory" && <MemoryPage onOpen={openProject} />}
      {view === "analytics" && <AnalyticsPage />}
    </AppLayout>
  );
}

function MobileNav({ view, setView }) {
  const items = [
    ["dashboard", <BrainCircuit size={17} />, "Projects"],
    ["new", <Plus size={17} />, "New"],
    ["memory", <Search size={17} />, "Memory"],
    ["analytics", <BarChart3 size={17} />, "Analytics"]
  ];

  return (
    <div className="mb-5 grid grid-cols-4 gap-2 lg:hidden">
      {items.map(([key, icon, label]) => (
        <button
          key={key}
          className={`grid min-h-12 place-items-center rounded-md border text-xs font-bold ${
            view === key ? "border-fern bg-fern text-white" : "border-stone-200 bg-white text-stone-600"
          }`}
          onClick={() => setView(key)}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}
