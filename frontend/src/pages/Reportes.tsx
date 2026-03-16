import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { reportsApi } from "@/api/reports";
import { teamsApi } from "@/api/teams";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { Table, TableCell, TableHead, TableRow, TableWrapper } from "@/components/ui/Table";
import { useAuthContext } from "@/context/AuthContext";

export function Reportes() {
  const [exportOpen, setExportOpen] = useState(false);
  const { player } = useAuthContext();
  const teamsQuery = useQuery({
    queryKey: ["teams", "all"],
    queryFn: () => teamsApi.list()
  });
  const playerReportQuery = useQuery({
    queryKey: ["reports", "player", player?.id],
    queryFn: () => reportsApi.player(player!.id),
    enabled: Boolean(player?.id)
  });
  const seasonReportQuery = useQuery({
    queryKey: ["reports", "season", "current"],
    queryFn: () =>
      reportsApi.season(
        new Date().getMonth() >= 6
          ? `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`
          : `${new Date().getFullYear() - 1}-${new Date().getFullYear()}`
      )
  });

  const playerStats = playerReportQuery.data?.data?.statistics as Record<string, number> | undefined;
  const seasonTeams = (seasonReportQuery.data?.data?.teams as Array<Record<string, unknown>> | undefined) ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Reports"
        title="Operational reports"
        description="A concise reporting surface for player summaries, season overviews, and export-ready snapshots."
        actions={
          <Button variant="primary" onClick={() => setExportOpen(true)}>
            Export
          </Button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Individual</p>
              <CardTitle className="mt-2">{player?.full_name ?? "No player linked"}</CardTitle>
            </div>
            <Badge variant="accent">Player report</Badge>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Appearances</p>
              <p className="mt-2 font-heading text-[28px] font-semibold">{playerStats?.appearances ?? "-"}</p>
            </div>
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Average rating</p>
              <p className="mt-2 font-heading text-[28px] font-semibold">{playerStats?.average_rating ?? "-"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Season overview</p>
              <CardTitle className="mt-2">Teams included</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {seasonTeams.length ? (
              seasonTeams.map((teamEntry, index) => (
                <div key={index} className="flex items-center justify-between rounded-sm border border-border bg-panel px-3 py-3">
                  <div>
                    <p className="text-[13px] font-medium text-primary">
                      {String((teamEntry.team as Record<string, unknown>)?.name ?? "Team")}
                    </p>
                    <p className="mt-1 text-[12px] text-secondary">
                      {String(teamEntry.matches_played ?? 0)} matches played
                    </p>
                  </div>
                  <Badge variant="neutral">{String(teamEntry.wins ?? 0)} wins</Badge>
                </div>
              ))
            ) : (
              <p className="text-[13px] text-secondary">No season data available yet.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <TableHead>Team</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Season</TableHead>
              <TableHead>Status</TableHead>
            </tr>
          </thead>
          <tbody>
            {(teamsQuery.data?.data ?? []).map((team) => (
              <TableRow key={team.id}>
                <TableCell>{team.name}</TableCell>
                <TableCell>{team.category}</TableCell>
                <TableCell>{team.season}</TableCell>
                <TableCell>
                  <Badge variant={team.active ? "success" : "neutral"}>{team.active ? "Active" : "Inactive"}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableWrapper>

      <Modal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="Export reports"
        description="Export endpoints are prepared on the backend. This UI flow is ready for PDF or spreadsheet actions."
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setExportOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => setExportOpen(false)}>
              Confirm
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-[13px] text-secondary">
          <p>Available export targets:</p>
          <ul className="space-y-2">
            <li className="rounded-sm border border-border bg-panel px-3 py-3">Player summary JSON</li>
            <li className="rounded-sm border border-border bg-panel px-3 py-3">Team performance snapshot</li>
            <li className="rounded-sm border border-border bg-panel px-3 py-3">Season overview payload</li>
          </ul>
        </div>
      </Modal>
    </section>
  );
}
