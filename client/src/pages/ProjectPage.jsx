import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Download, Mail, PlayCircle, Send } from "lucide-react";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
import { Field, inputClass } from "../components/Field.jsx";
import { ReportPanel } from "../components/ReportPanel.jsx";
import { ScoreRadar } from "../components/ScoreRadar.jsx";
import { WorkflowCanvas } from "../components/WorkflowCanvas.jsx";
import { api, downloadExport } from "../services/api.js";

export function ProjectPage({ projectId, onBack }) {
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("Should I target B2B first?");
  const queryClient = useQueryClient();
  const projectQuery = useQuery({ queryKey: ["project", projectId], queryFn: () => api.project(projectId) });
  const workflowQuery = useQuery({ queryKey: ["workflow"], queryFn: api.workflow });
  const boardroomQuery = useQuery({ queryKey: ["boardroom", projectId], queryFn: () => api.boardroom(projectId) });
  const autoMutation = useMutation({
    mutationFn: () => api.autoWorkflow(projectId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["project", projectId] })
  });
  const boardroomMutation = useMutation({
    mutationFn: () => api.createBoardroom(projectId, question),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["boardroom", projectId] })
  });
  const emailMutation = useMutation({ mutationFn: () => api.emailExport(projectId, email) });

  if (projectQuery.isLoading || workflowQuery.isLoading) {
    return <Card>Loading project workspace...</Card>;
  }

  const { project, runs, reports, score } = projectQuery.data;
  const agents = workflowQuery.data.agents;
  const latestSession = boardroomQuery.data?.sessions?.[0];

  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Button variant="ghost" className="mb-2 px-0" onClick={onBack}>
            <ArrowLeft size={16} /> Back
          </Button>
          <h1 className="text-2xl font-bold">{project.startupName}</h1>
          <p className="mt-1 max-w-3xl text-stone-600">{project.startupIdea}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => downloadExport(projectId, "markdown")}>
            <Download size={16} /> Markdown
          </Button>
          <Button variant="secondary" onClick={() => downloadExport(projectId, "json")}>
            <Download size={16} /> JSON
          </Button>
          <Button variant="secondary" onClick={() => downloadExport(projectId, "pdf")}>
            <Download size={16} /> PDF
          </Button>
          <Button loading={autoMutation.isPending} onClick={() => autoMutation.mutate()}>
            <PlayCircle size={16} /> Auto Mode
          </Button>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Agent Workflow</h2>
            <span className="rounded bg-fern/10 px-2 py-1 text-xs font-bold text-fern">{project.status}</span>
          </div>
          <WorkflowCanvas agents={agents} runs={runs} />
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Startup Health</h2>
            <div className="grid h-14 w-14 place-items-center rounded-md bg-gold/15 text-xl font-bold text-gold">{score?.overall || project.startupScore || 0}</div>
          </div>
          <ScoreRadar score={score} />
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <Card>
          <h2 className="mb-4 text-lg font-bold">Reports and Approval</h2>
          <ReportPanel projectId={projectId} agents={agents} runs={runs} reports={reports} />
        </Card>
        <div className="grid gap-5">
          <Card>
            <h2 className="mb-4 text-lg font-bold">AI Boardroom</h2>
            <div className="grid gap-3">
              <Field label="Question">
                <textarea className={`${inputClass} min-h-20`} value={question} onChange={(event) => setQuestion(event.target.value)} />
              </Field>
              <Button loading={boardroomMutation.isPending} onClick={() => boardroomMutation.mutate()}>
                <Send size={16} /> Start Debate
              </Button>
              {latestSession && (
                <div className="grid gap-3 text-sm">
                  {latestSession.messages.map((message, index) => (
                    <div key={`${message.role}-${index}`} className="rounded-md bg-mist p-3">
                      <div className="font-bold">{message.role}</div>
                      <p className="mt-1 text-stone-600">{message.content}</p>
                    </div>
                  ))}
                  <div className="rounded-md border border-fern/20 bg-fern/10 p-3">
                    <div className="font-bold text-fern">Consensus</div>
                    <p className="mt-1 text-stone-700">{latestSession.consensus}</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
          <Card>
            <h2 className="mb-4 text-lg font-bold">Email Automation</h2>
            <div className="grid gap-3">
              <Field label="Recipient Email">
                <input className={inputClass} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="investor@example.com" />
              </Field>
              <Button variant="secondary" loading={emailMutation.isPending} onClick={() => emailMutation.mutate()} disabled={!email}>
                <Mail size={16} /> Send Reports
              </Button>
              {emailMutation.data && <p className="text-sm text-stone-600">{emailMutation.data.message}</p>}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
