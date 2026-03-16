import { useQuery } from "@tanstack/react-query";
import { nutritionApi } from "@/api/nutrition";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TableCell, TableHead, TableRow, TableWrapper } from "@/components/ui/Table";
import { useAuthContext } from "@/context/AuthContext";
import { formatDate, formatMetric } from "@/utils/formatters";

export function Nutricion() {
  const { player } = useAuthContext();
  const plansQuery = useQuery({
    queryKey: ["nutrition-plans", player?.id ?? "all"],
    queryFn: () => nutritionApi.list(player?.id ? { player_id: player.id } : undefined)
  });

  const plans = plansQuery.data?.data ?? [];
  const activePlan = plans.find((plan) => plan.active) ?? plans[0];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Nutrition"
        title="Nutrition plans"
        description="Daily macros, active windows, and planning history for athlete nutrition management."
      />

      {activePlan ? (
        <Card>
          <CardHeader>
            <div>
              <Badge variant="accent">Active plan</Badge>
              <CardTitle className="mt-3 text-[24px]">
                {formatDate(activePlan.start_date)} to {formatDate(activePlan.end_date)}
              </CardTitle>
              <p className="mt-3 max-w-3xl text-[13px] leading-6 text-secondary">
                {activePlan.notes ?? "No operational notes were added to this plan."}
              </p>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Calories</p>
              <p className="mt-2 font-heading text-[24px] font-semibold">{formatMetric(activePlan.daily_calories, " kcal")}</p>
            </div>
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Protein</p>
              <p className="mt-2 font-heading text-[24px] font-semibold">{formatMetric(activePlan.daily_protein_g, " g")}</p>
            </div>
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Carbs</p>
              <p className="mt-2 font-heading text-[24px] font-semibold">{formatMetric(activePlan.daily_carbs_g, " g")}</p>
            </div>
            <div className="rounded-sm border border-border bg-panel px-3 py-3">
              <p className="text-[11px] uppercase tracking-[0.08em] text-secondary">Fats</p>
              <p className="mt-2 font-heading text-[24px] font-semibold">{formatMetric(activePlan.daily_fats_g, " g")}</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-10 text-[13px] text-secondary">No active nutrition plan available yet.</CardContent>
        </Card>
      )}

      {plans.length ? (
        <TableWrapper>
          <Table>
            <thead>
              <tr>
                <TableHead>Player</TableHead>
                <TableHead>Window</TableHead>
                <TableHead>Calories</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Restrictions</TableHead>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <TableRow key={plan.id}>
                  <TableCell>{plan.player.full_name}</TableCell>
                  <TableCell>{formatDate(plan.start_date)} - {formatDate(plan.end_date)}</TableCell>
                  <TableCell>{formatMetric(plan.daily_calories, " kcal")}</TableCell>
                  <TableCell>
                    <Badge variant={plan.active ? "accent" : "neutral"}>{plan.active ? "Active" : "Historical"}</Badge>
                  </TableCell>
                  <TableCell>{plan.restrictions || "-"}</TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </TableWrapper>
      ) : null}
    </section>
  );
}
