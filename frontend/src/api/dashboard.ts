import { api } from "./axios";
import type { ApiEnvelope, DashboardOverviewResponse, Match, TeamStats } from "@/types";

export const dashboardApi = {
  async overview() {
    const response = await api.get<DashboardOverviewResponse>("/dashboard/overview");
    return response.data;
  },
  async teamStats(teamId?: number) {
    const response = await api.get<ApiEnvelope<TeamStats>>("/dashboard/team_stats", {
      params: teamId ? { team_id: teamId } : undefined
    });
    return response.data;
  },
  async recentMatches() {
    const response = await api.get<ApiEnvelope<Match[]>>("/dashboard/recent_matches");
    return response.data;
  }
};
