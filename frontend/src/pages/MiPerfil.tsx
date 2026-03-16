import { Activity, Target, Timer } from "lucide-react";
import { MatchCard } from "@/components/MatchCard";
import { PageHeader } from "@/components/PageHeader";
import { PlayerCard } from "@/components/PlayerCard";
import { StatsCard } from "@/components/StatsCard";
import { Card, CardContent } from "@/components/ui/Card";
import { useAuthContext } from "@/context/AuthContext";
import { usePlayerProfile, usePlayerStatistics } from "@/hooks/usePlayers";

export function MiPerfil() {
  const { player } = useAuthContext();
  const profileQuery = usePlayerProfile(player?.id);
  const statisticsQuery = usePlayerStatistics(player?.id);

  if (!player) {
    return (
      <Card>
        <CardContent className="py-10 text-[13px] text-secondary">
          This account does not have a player profile associated with it.
        </CardContent>
      </Card>
    );
  }

  const profile = profileQuery.data?.data;
  const stats = statisticsQuery.data?.data;

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Players"
        title="Player profile"
        description="A focused player workspace with identity, availability, and recent performance context."
      />

      <div className="grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
        <PlayerCard player={profile?.player ?? player} />
        <div className="grid gap-4 md:grid-cols-3">
          <StatsCard title="Appearances" value={stats?.appearances ?? "-"} description="Official appearances recorded across matches." icon={Activity} />
          <StatsCard title="Minutes" value={stats?.minutes_played ?? "-"} description="Accumulated load registered in match performance entries." icon={Timer} />
          <StatsCard title="Contribution" value={`${stats?.goals ?? 0} G / ${stats?.assists ?? 0} A`} description="Combined direct attacking output." icon={Target} />
        </div>
      </div>

      <Card>
        <CardContent className="grid gap-4 pt-4 xl:grid-cols-2">
          {(profile?.recent_matches ?? []).length ? (
            (profile?.recent_matches ?? []).map((match) => <MatchCard key={match.id} match={match} />)
          ) : (
            <div className="rounded-sm border border-dashed border-border px-4 py-10 text-[13px] text-secondary">
              No recent matches recorded for this profile.
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
