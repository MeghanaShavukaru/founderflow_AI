import { useQuery } from "@tanstack/react-query";
import { Clock, Plus, Trophy } from "lucide-react";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
import { api } from "../services/api.js";

export function DashboardPage({ onOpen, onNew }) {
  const { data, isLoading } = useQuery({ queryKey: ["projects"], queryFn: api.projects });
  const projects = data?.projects || [];

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="mt-1 text-stone-500">Track venture blueprints, scores, and workflow status.</p>
        </div>
        <Button onClick={onNew}>
          <Plus size={16} /> New Venture
        </Button>
      </header>
      {isLoading ? (
        <Card>Loading projects...</Card>
      ) : projects.length === 0 ? (
        <Card className="text-center">
          <p className="font-semibold">No projects yet.</p>
          <p className="mt-1 text-sm text-stone-500">Create your first startup blueprint to begin.</p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <button key={project.id} className="text-left" onClick={() => onOpen(project.id)}>
              <Card className="h-full transition hover:border-fern">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold">{project.startupName}</h2>
                    <p className="mt-2 line-clamp-3 text-sm text-stone-600">{project.startupIdea}</p>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-gold/15 font-bold text-gold">
                    {project.startupScore || 0}
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded bg-fern/10 px-2 py-1 text-fern">{project.status}</span>
                  <span className="inline-flex items-center gap-1 rounded bg-stone-100 px-2 py-1 text-stone-600">
                    <Trophy size={13} /> Score {project.startupScore || 0}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded bg-stone-100 px-2 py-1 text-stone-600">
                    <Clock size={13} /> {new Date(project.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </Card>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
