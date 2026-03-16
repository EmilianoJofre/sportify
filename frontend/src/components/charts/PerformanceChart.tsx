import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { chartTheme } from "@/styles/theme";

const scoreMap: Record<string, number> = {
  win: 3,
  draw: 1,
  loss: 0,
  pending: 0
};

export function PerformanceChart({ form }: { form: string[] }) {
  const data = form.map((result, index) => ({
    label: `M${index + 1}`,
    score: scoreMap[result] ?? 0
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke={chartTheme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={chartTheme.axis} tickLine={false} axisLine={false} />
          <YAxis stroke={chartTheme.axis} tickLine={false} axisLine={false} allowDecimals={false} domain={[0, 3]} />
          <Tooltip
            cursor={{ stroke: chartTheme.accentSoft }}
            contentStyle={{
              background: chartTheme.tooltipBackground,
              borderColor: chartTheme.tooltipBorder,
              borderRadius: 2,
              color: chartTheme.secondary
            }}
          />
          <Line type="monotone" dataKey="score" stroke={chartTheme.accent} strokeWidth={2} dot={{ r: 3, fill: chartTheme.accent }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
