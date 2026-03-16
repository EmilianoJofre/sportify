import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/api/dashboard";

export function useDashboard(teamId?: number) {
  const overviewQuery = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: dashboardApi.overview
  });

  const teamStatsQuery = useQuery({
    queryKey: ["dashboard", "teamStats", teamId ?? "default"],
    queryFn: () => dashboardApi.teamStats(teamId)
  });

  const recentMatchesQuery = useQuery({
    queryKey: ["dashboard", "recentMatches"],
    queryFn: dashboardApi.recentMatches
  });

  return {
    overviewQuery,
    teamStatsQuery,
    recentMatchesQuery
  };
}
