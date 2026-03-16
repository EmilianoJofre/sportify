import { Activity, ShieldAlert, Trophy, UsersRound } from "lucide-react";
import { MatchCard } from "@/components/MatchCard";
import { PageHeader } from "@/components/PageHeader";
import { StatsCard } from "@/components/StatsCard";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { TeamStatsChart } from "@/components/charts/TeamStatsChart";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { useAuthContext } from "@/context/AuthContext";
import { useDashboard } from "@/hooks/useDashboard";

export function Dashboard() {
  const { player } = useAuthContext();
  const { overviewQuery, teamStatsQuery, recentMatchesQuery } = useDashboard(player?.active_team?.id);

  const overview = overviewQuery.data?.data;
  const teamStats = teamStatsQuery.data?.data;
  const recentMatches = recentMatchesQuery.data?.data ?? overviewQuery.data?.included?.recent_matches ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Overview"
        title="Team performance overview"
        description="A focused, high-contrast view of roster activity, competitive output, and near-term schedule."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Active players"
          value={overview?.active_players ?? "-"}
          description="Players currently available in the tracked roster."
          icon={UsersRound}
        />
        <StatsCard
          title="Upcoming matches"
          value={overview?.upcoming_matches ?? "-"}
          description="Fixtures already scheduled and waiting for matchday."
          icon={Activity}
        />
        <StatsCard
          title="Win rate"
          value={`${overview?.win_rate ?? 0}%`}
          description="Completed matches turned into wins this season."
          icon={Trophy}
        />
        <StatsCard
          title="Active injuries"
          value={overview?.active_injuries ?? "-"}
          description="Open recovery cases requiring monitoring and coordination."
          icon={ShieldAlert}
          tone="flame"
        />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Form</p>
              <CardTitle className="mt-2">Last 10 matches</CardTitle>
            </div>
            <Badge variant="accent">
              {overview?.goals_for ?? 0} GF / {overview?.goals_against ?? 0} GA
            </Badge>
          </CardHeader>
          <CardContent>
            <PerformanceChart form={overview?.recent_form ?? []} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Competitive balance</p>
              <CardTitle className="mt-2">{teamStats?.team?.name ?? "Current team"}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {teamStats ? <TeamStatsChart stats={teamStats} /> : <p className="text-[13px] text-secondary">No team stats available.</p>}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Recent matches</p>
            <CardTitle className="mt-2">Latest competitive activity</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 xl:grid-cols-2">
          {recentMatches.length ? (
            recentMatches.slice(0, 4).map((match) => <MatchCard key={match.id} match={match} />)
          ) : (
            <div className="rounded-sm border border-dashed border-border px-4 py-10 text-[13px] text-secondary">
              No matches available yet.
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
