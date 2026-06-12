import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "../components/Card.jsx";
import { api } from "../services/api.js";

export function AnalyticsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["analytics"], queryFn: api.analytics });

  if (isLoading) return <Card>Loading analytics...</Card>;

  return (
    <div className="grid gap-5">
      <header>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="mt-1 text-stone-500">Agent runtime, completion rate, token usage, and usage mix.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Agent Runs" value={data.totalRuns} />
        <Metric label="Completion Rate" value={`${data.completionRate}%`} />
        <Metric label="Token Usage" value={data.tokenUsage} />
        <Metric label="Avg Runtime" value={`${data.avgRuntime}ms`} />
      </div>
      <Card>
        <h2 className="mb-4 text-lg font-bold">Most Used Agents</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.agentUsage}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} angle={-15} height={90} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="runs" fill="#24695c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <Card>
      <div className="text-sm font-semibold text-stone-500">{label}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
    </Card>
  );
}
