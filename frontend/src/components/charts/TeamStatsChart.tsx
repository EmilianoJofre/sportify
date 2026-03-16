import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TeamStats } from "@/types";
import { chartTheme } from "@/styles/theme";

export function TeamStatsChart({ stats }: { stats: TeamStats }) {
  const data = [
    { label: "Victorias", value: stats.wins },
    { label: "Empates", value: stats.draws },
    { label: "Derrotas", value: stats.losses }
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke={chartTheme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={chartTheme.axis} tickLine={false} axisLine={false} />
          <YAxis stroke={chartTheme.axis} tickLine={false} axisLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              background: chartTheme.tooltipBackground,
              borderColor: chartTheme.tooltipBorder,
              borderRadius: 2,
              color: chartTheme.secondary
            }}
          />
          <Bar dataKey="value" fill={chartTheme.accent} radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
