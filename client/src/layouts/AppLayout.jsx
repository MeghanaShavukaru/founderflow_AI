import { BarChart3, BrainCircuit, LogOut, Plus, Search } from "lucide-react";
import { Button } from "../components/Button.jsx";
import { useAuthStore } from "../store/authStore.js";

export function AppLayout({ children, view, setView }) {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-mist">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-stone-200 bg-white px-4 py-5 lg:block">
        <div className="mb-8">
          <div className="text-lg font-bold text-ink">AI Venture Studio</div>
          <div className="mt-1 text-sm text-stone-500">{user?.email}</div>
        </div>
        <nav className="grid gap-2">
          <NavButton active={view === "dashboard"} onClick={() => setView("dashboard")} icon={<BrainCircuit size={18} />}>
            Projects
          </NavButton>
          <NavButton active={view === "new"} onClick={() => setView("new")} icon={<Plus size={18} />}>
            New Venture
          </NavButton>
          <NavButton active={view === "memory"} onClick={() => setView("memory")} icon={<Search size={18} />}>
            RAG Memory
          </NavButton>
          <NavButton active={view === "analytics"} onClick={() => setView("analytics")} icon={<BarChart3 size={18} />}>
            Analytics
          </NavButton>
        </nav>
        <Button className="absolute bottom-5 left-4 right-4" variant="secondary" onClick={logout}>
          <LogOut size={16} /> Logout
        </Button>
      </aside>
      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">{children}</div>
      </main>
    </div>
  );
}

function NavButton({ children, active, icon, ...props }) {
  return (
    <button
      className={`flex h-10 items-center gap-3 rounded-md px-3 text-left text-sm font-semibold transition ${
        active ? "bg-fern text-white" : "text-stone-600 hover:bg-mist hover:text-ink"
      }`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
