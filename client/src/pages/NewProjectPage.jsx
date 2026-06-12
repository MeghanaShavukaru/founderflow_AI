import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Rocket } from "lucide-react";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { api } from "../services/api.js";

const initial = {
  startupName: "FounderOS",
  startupIdea: "An AI operating system that helps first-time founders validate ideas, generate investor materials, and manage launch plans.",
  industry: "SaaS / AI",
  targetUsers: "first-time startup founders and accelerator teams",
  country: "United States",
  budget: "$20,000",
  timeline: "12 weeks"
};

export function NewProjectPage({ onCreated }) {
  const [form, setForm] = useState(initial);
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: api.createProject,
    onSuccess: ({ project }) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      onCreated(project.id);
    }
  });

  return (
    <div className="grid gap-5">
      <header>
        <h1 className="text-2xl font-bold">Create Startup Project</h1>
        <p className="mt-1 text-stone-500">Structured intake gives every agent better context.</p>
      </header>
      <Card>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            mutation.mutate(form);
          }}
        >
          <Field label="Startup Name">
            <input className={inputClass} value={form.startupName} onChange={(event) => setForm({ ...form, startupName: event.target.value })} />
          </Field>
          <Field label="Industry">
            <input className={inputClass} value={form.industry} onChange={(event) => setForm({ ...form, industry: event.target.value })} />
          </Field>
          <Field label="Target Users">
            <input className={inputClass} value={form.targetUsers} onChange={(event) => setForm({ ...form, targetUsers: event.target.value })} />
          </Field>
          <Field label="Country">
            <input className={inputClass} value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} />
          </Field>
          <Field label="Budget">
            <input className={inputClass} value={form.budget} onChange={(event) => setForm({ ...form, budget: event.target.value })} />
          </Field>
          <Field label="Timeline">
            <input className={inputClass} value={form.timeline} onChange={(event) => setForm({ ...form, timeline: event.target.value })} />
          </Field>
          <Field label="Startup Idea">
            <textarea
              className={`${inputClass} min-h-32 md:col-span-2`}
              value={form.startupIdea}
              onChange={(event) => setForm({ ...form, startupIdea: event.target.value })}
            />
          </Field>
          {mutation.error && <p className="md:col-span-2 rounded-md bg-coral/10 px-3 py-2 text-sm text-coral">{mutation.error.message}</p>}
          <div className="md:col-span-2">
            <Button loading={mutation.isPending}>
              <Rocket size={16} /> Create Project
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
