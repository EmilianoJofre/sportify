import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { PhysicalAssessment } from "@/types";
import { formatDate } from "@/utils/formatters";
import { chartTheme } from "@/styles/theme";

export function PhysicalProgressChart({ assessments }: { assessments: PhysicalAssessment[] }) {
  const data = [...assessments]
    .slice()
    .reverse()
    .map((assessment) => ({
      label: formatDate(assessment.assessment_date, { month: "short" }),
      weight: assessment.weight,
      bodyFat: assessment.body_fat_percentage
    }));

  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke={chartTheme.grid} vertical={false} />
          <XAxis dataKey="label" stroke={chartTheme.axis} tickLine={false} axisLine={false} />
          <YAxis stroke={chartTheme.axis} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              background: chartTheme.tooltipBackground,
              borderColor: chartTheme.tooltipBorder,
              borderRadius: 2,
              color: chartTheme.secondary
            }}
          />
          <Line type="monotone" dataKey="weight" stroke={chartTheme.accent} strokeWidth={2} name="Peso" dot={false} />
          <Line type="monotone" dataKey="bodyFat" stroke={chartTheme.secondary} strokeWidth={2} name="Grasa" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
