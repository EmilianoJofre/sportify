import { MapPin, Trophy } from "lucide-react";
import type { Match } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatDateTime, formatResult } from "@/utils/formatters";

export function MatchCard({ match }: { match: Match }) {
  const resultVariant = match.result === "win" ? "success" : match.result === "loss" ? "danger" : "neutral";

  return (
    <Card>
      <CardHeader>
        <div>
          <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">{match.match_type}</p>
          <CardTitle className="mt-2 text-[18px]">
            {match.team.name} vs {match.opponent_name}
          </CardTitle>
          <div className="mt-3 flex flex-wrap gap-3 text-[13px] text-secondary">
            <span className="flex items-center gap-2">
              <Trophy className="h-3.5 w-3.5 text-accent" />
              {formatResult(match.result)}
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-secondary" />
              {match.location}
            </span>
          </div>
        </div>
        <div className="text-right">
          <Badge variant={resultVariant}>{match.status}</Badge>
          <p className="mt-3 text-[11px] uppercase tracking-[0.08em] text-secondary">{formatDateTime(match.match_date)}</p>
          <p className="mt-2 font-heading text-[28px] font-semibold tracking-[-0.04em] text-primary">
            {match.team_score ?? "-"} : {match.opponent_score ?? "-"}
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0 text-[13px] text-secondary">
        <span>{match.is_home ? "Home fixture" : "Away fixture"}</span>
        <span>{match.notes ?? "No additional notes"}</span>
      </CardContent>
    </Card>
  );
}
