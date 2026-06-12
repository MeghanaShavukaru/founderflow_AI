import { useEffect, useState } from "react";
import { Check, Play, RefreshCw, Save } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "./Button.jsx";
import { Field, inputClass } from "./Field.jsx";
import { api } from "../services/api.js";

export function ReportPanel({ projectId, agents, runs = [], reports = [] }) {
  const queryClient = useQueryClient();
  const [agentId, setAgentId] = useState(agents[0]?.id || "");
  const activeAgent = agents.find((agent) => agent.id === agentId) || agents[0];
  const run = runs.find((item) => item.agentId === activeAgent?.id);
  const report = reports.find((item) => item.agentId === activeAgent?.id);
  const [content, setContent] = useState(report?.content || run?.output || "");

  useEffect(() => {
    setContent(report?.content || run?.output || "");
  }, [report?.content, run?.output, activeAgent?.id]);

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["project", projectId] });
  const runMutation = useMutation({ mutationFn: () => api.runAgent(projectId, activeAgent.id), onSuccess: invalidate });
  const approveMutation = useMutation({ mutationFn: () => api.approveAgent(projectId, activeAgent.id), onSuccess: invalidate });
  const editMutation = useMutation({ mutationFn: () => api.editAgent(projectId, activeAgent.id, content), onSuccess: invalidate });

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <select className={inputClass} value={activeAgent?.id || ""} onChange={(event) => setAgentId(event.target.value)}>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
        <Button loading={runMutation.isPending} onClick={() => runMutation.mutate()}>
          {run?.output ? <RefreshCw size={16} /> : <Play size={16} />} {run?.output ? "Regenerate" : "Run Agent"}
        </Button>
        <Button variant="secondary" loading={editMutation.isPending} onClick={() => editMutation.mutate()} disabled={!content}>
          <Save size={16} /> Save Edit
        </Button>
        <Button variant="secondary" loading={approveMutation.isPending} onClick={() => approveMutation.mutate()} disabled={!content}>
          <Check size={16} /> Approve
        </Button>
      </div>
      <Field label={activeAgent?.outputFile || "Report"}>
        <textarea
          className={`${inputClass} min-h-[420px] font-mono text-xs leading-5`}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Run this agent to generate its report."
        />
      </Field>
    </div>
  );
}
