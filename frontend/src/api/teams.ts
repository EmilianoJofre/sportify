import { api } from "./axios";
import type { ApiEnvelope, TeamPlayerAssignment, TeamStats, TeamSummary, TrainingSession } from "@/types";
import type { Match } from "@/types";

export const teamsApi = {
  async list(params?: Record<string, string | number>) {
    const response = await api.get<ApiEnvelope<TeamSummary[]>>("/teams", { params });
    return response.data;
  },
  async roster(teamId: number) {
    const response = await api.get<ApiEnvelope<TeamPlayerAssignment[]>>(`/teams/${teamId}/roster`);
    return response.data;
  },
  async schedule(teamId: number) {
    const response = await api.get<ApiEnvelope<{ upcoming_matches: Match[]; training_sessions: TrainingSession[] }>>(
      `/teams/${teamId}/schedule`
    );
    return response.data;
  },
  async statistics(teamId: number) {
    const response = await api.get<ApiEnvelope<TeamStats>>(`/teams/${teamId}/statistics`);
    return response.data;
  }
};
