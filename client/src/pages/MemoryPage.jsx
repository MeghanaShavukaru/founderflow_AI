import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Card } from "../components/Card.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { api } from "../services/api.js";

export function MemoryPage({ onOpen }) {
  const [query, setQuery] = useState("");
  const { data } = useQuery({ queryKey: ["memory", query], queryFn: () => api.memory(query) });

  return (
    <div className="grid gap-5">
      <header>
        <h1 className="text-2xl font-bold">RAG Memory</h1>
        <p className="mt-1 text-stone-500">Search historical projects and generated reports.</p>
      </header>
      <Card>
        <Field label="Ask about previous work">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-stone-400" size={16} />
            <input className={`${inputClass} w-full pl-9`} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What was my previous fintech startup idea?" />
          </div>
        </Field>
      </Card>
      <div className="grid gap-3">
        {(data?.results || []).map((result) => (
          <button key={result.projectId} className="text-left" onClick={() => onOpen(result.projectId)}>
            <Card className="transition hover:border-fern">
              <h2 className="font-bold">{result.startupName}</h2>
              <p className="mt-1 text-sm text-stone-600">{result.snippet}</p>
              <p className="mt-3 text-xs font-semibold text-fern">{result.reportCount} reports stored</p>
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}
