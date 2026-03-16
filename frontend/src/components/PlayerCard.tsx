import { ShieldPlus, UserCircle2 } from "lucide-react";
import type { Player } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { formatMetric } from "@/utils/formatters";

export function PlayerCard({ player }: { player: Player }) {
  return (
    <Card>
      <CardHeader className="items-center">
        <div className="flex items-center gap-3">
          {player.photo_url ? (
            <img
              src={player.photo_url}
              alt={player.full_name}
              className="h-12 w-12 rounded-sm border border-border object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border bg-panel">
              <UserCircle2 className="h-6 w-6 text-secondary" />
            </div>
          )}
          <div>
            <CardTitle className="text-[18px]">{player.full_name}</CardTitle>
            <p className="mt-1 text-[13px] text-secondary">{player.active_team?.name ?? "No active team assigned"}</p>
          </div>
        </div>
        <Badge variant="accent">{player.position ?? "Undefined position"}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-sm border border-border bg-panel px-3 py-3">
            <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Jersey</p>
            <p className="mt-2 text-[20px] font-semibold text-primary">#{player.jersey_number ?? "--"}</p>
          </div>
          <div className="rounded-sm border border-border bg-panel px-3 py-3">
            <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Weight</p>
            <p className="mt-2 text-[20px] font-semibold text-primary">{formatMetric(player.weight, " kg")}</p>
          </div>
        </div>
        <div className="grid gap-2 text-[13px] text-secondary">
          <p><span className="text-primary">Email:</span> {player.email ?? "-"}</p>
          <p><span className="text-primary">Blood type:</span> {player.blood_type ?? "-"}</p>
          <div className="flex items-center gap-2">
            <ShieldPlus className="h-3.5 w-3.5 text-accent" />
            <span>{player.emergency_contact_name ?? "No emergency contact"}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
