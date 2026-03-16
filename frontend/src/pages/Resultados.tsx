import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { Table, TableCell, TableHead, TableRow, TableWrapper } from "@/components/ui/Table";
import { useMatches } from "@/hooks/useMatches";
import { formatDateTime, formatResult } from "@/utils/formatters";

export function Resultados() {
  const [status, setStatus] = useState("");
  const matchesQuery = useMatches(status ? { status } : undefined);
  const matches = matchesQuery.data?.data ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Matches"
        title="Schedule and results"
        description="A Linear-style fixture table for quick scanning across match type, location, and final score."
        actions={
          <div className="w-[220px]">
            <Select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter matches by status">
              <option value="">All statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="finished">Finished</option>
            </Select>
          </div>
        }
      />

      {matches.length ? (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <TableHead>Match</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Status</TableHead>
              </tr>
            </thead>
            <tbody>
              {matches.map((match) => {
                const variant = match.result === "win" ? "success" : match.result === "loss" ? "danger" : "neutral";

                return (
                  <TableRow key={match.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-primary">{match.team.name} vs {match.opponent_name}</p>
                        <p className="mt-1 text-[12px] text-secondary">{match.match_type}</p>
                      </div>
                    </TableCell>
                    <TableCell>{formatDateTime(match.match_date)}</TableCell>
                    <TableCell>{match.location}</TableCell>
                    <TableCell className="font-heading text-[16px] tracking-[-0.03em]">
                      {match.team_score ?? "-"} : {match.opponent_score ?? "-"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={variant}>{formatResult(match.result)}</Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </tbody>
          </Table>
        </TableWrapper>
      ) : (
        <Card>
          <CardContent className="py-10 text-[13px] text-secondary">No matches found for the selected filter.</CardContent>
        </Card>
      )}
    </section>
  );
}
