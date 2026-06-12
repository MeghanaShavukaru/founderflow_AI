import ReactFlow, { Background, Controls } from "reactflow";

const statusColors = {
  Pending: "#d6d3d1",
  Running: "#d9a441",
  Completed: "#24695c",
  Approved: "#18211f",
  Failed: "#d95d39"
};

export function WorkflowCanvas({ agents, runs = [] }) {
  const runByAgent = Object.fromEntries(runs.map((run) => [run.agentId, run]));
  const nodes = agents.map((agent, index) => {
    const status = runByAgent[agent.id]?.status || "Pending";
    return {
      id: agent.id,
      position: { x: 80 + (index % 3) * 250, y: Math.floor(index / 3) * 120 },
      data: { label: `${agent.name}\n${status}` },
      style: {
        borderLeft: `6px solid ${statusColors[status] || "#d6d3d1"}`,
        width: 210,
        whiteSpace: "pre-line",
        fontSize: 12,
        fontWeight: 700,
        color: "#18211f"
      }
    };
  });

  const edges = agents.slice(0, -1).map((agent, index) => ({
    id: `${agent.id}-${agents[index + 1].id}`,
    source: agent.id,
    target: agents[index + 1].id,
    animated: runByAgent[agents[index + 1].id]?.status === "Running",
    style: { stroke: "#9ca3af" }
  }));

  return (
    <div className="h-[430px] overflow-hidden rounded-lg border border-stone-200 bg-white">
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background color="#e7ebe7" />
        <Controls />
      </ReactFlow>
    </div>
  );
}
