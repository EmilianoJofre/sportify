import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { physicalApi } from "@/api/physical";
import { PageHeader } from "@/components/PageHeader";
import { PhysicalProgressChart } from "@/components/charts/PhysicalProgressChart";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Table, TableCell, TableHead, TableRow, TableWrapper } from "@/components/ui/Table";
import { useAuthContext } from "@/context/AuthContext";
import { usePlayers } from "@/hooks/usePlayers";
import { formatDate, formatMetric } from "@/utils/formatters";

export function EstadoFisico() {
  const { player } = useAuthContext();
  const [selectedPlayerId, setSelectedPlayerId] = useState<number | undefined>(player?.id);
  const playersQuery = usePlayers();
  const assessmentsQuery = useQuery({
    queryKey: ["physical-assessments", selectedPlayerId ?? "all"],
    queryFn: () => physicalApi.list(selectedPlayerId ? { player_id: selectedPlayerId } : undefined)
  });

  const assessments = assessmentsQuery.data?.data ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Performance"
        title="Physical status"
        description="Track assessment history, compare biometrics, and review recent measurements in a dense workspace."
        actions={
          !player ? (
            <div className="w-[240px]">
              <Select
                value={selectedPlayerId ?? ""}
                onChange={(event) => setSelectedPlayerId(event.target.value ? Number(event.target.value) : undefined)}
              >
                <option value="">All players</option>
                {(playersQuery.data?.data ?? []).map((playerOption) => (
                  <option key={playerOption.id} value={playerOption.id}>
                    {playerOption.full_name}
                  </option>
                ))}
              </Select>
            </div>
          ) : null
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Trend</p>
              <CardTitle className="mt-2">Weight vs body fat</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <PhysicalProgressChart assessments={assessments.slice(0, 10)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Snapshot</p>
              <CardTitle className="mt-2">Latest entries</CardTitle>
            </div>
            <Badge variant="neutral">{assessments.length} records</Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {assessments.slice(0, 4).map((assessment) => (
              <div key={assessment.id} className="rounded-sm border border-border bg-panel px-3 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[13px] font-medium text-primary">{assessment.player.full_name}</p>
                    <p className="mt-1 text-[12px] text-secondary">{formatDate(assessment.assessment_date)}</p>
                  </div>
                  <Badge variant="accent">{formatMetric(assessment.weight, " kg")}</Badge>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[12px] text-secondary">
                  <span>VO2 max: {formatMetric(assessment.vo2_max)}</span>
                  <span>Jump: {formatMetric(assessment.vertical_jump, " cm")}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {assessments.length ? (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <TableHead>Player</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Weight</TableHead>
                <TableHead>VO2 max</TableHead>
                <TableHead>Jump</TableHead>
              </tr>
            </thead>
            <tbody>
              {assessments.slice(0, 12).map((assessment) => (
                <TableRow key={assessment.id}>
                  <TableCell>{assessment.player.full_name}</TableCell>
                  <TableCell>{formatDate(assessment.assessment_date)}</TableCell>
                  <TableCell>{formatMetric(assessment.weight, " kg")}</TableCell>
                  <TableCell>{formatMetric(assessment.vo2_max)}</TableCell>
                  <TableCell>{formatMetric(assessment.vertical_jump, " cm")}</TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      ) : null}
    </section>
  );
}
