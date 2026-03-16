import { api } from "./axios";
import type { ApiEnvelope } from "@/types";

export const reportsApi = {
  async player(playerId: number) {
    const response = await api.get<ApiEnvelope<Record<string, unknown>>>(`/reports/player/${playerId}`);
    return response.data;
  },
  async team(teamId: number) {
    const response = await api.get<ApiEnvelope<Record<string, unknown>>>(`/reports/team/${teamId}`);
    return response.data;
  },
  async season(season: string) {
    const response = await api.get<ApiEnvelope<Record<string, unknown>>>(`/reports/season/${season}`);
    return response.data;
  }
};
