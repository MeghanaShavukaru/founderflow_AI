import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

export function ScoreRadar({ score }) {
  const data = [
    { label: "Demand", value: score?.marketDemand || 0 },
    { label: "Competition", value: score?.competition || 0 },
    { label: "Revenue", value: score?.revenuePotential || 0 },
    { label: "Feasibility", value: score?.technicalFeasibility || 0 },
    { label: "Execution", value: score?.executionComplexity || 0 }
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="label" tick={{ fontSize: 12 }} />
          <Radar dataKey="value" stroke="#24695c" fill="#24695c" fillOpacity={0.25} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
