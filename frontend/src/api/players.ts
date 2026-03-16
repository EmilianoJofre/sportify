import { api } from "./axios";
import type { ApiEnvelope, Match, NutritionPlan, PhysicalAssessment, Player } from "@/types";

export const playersApi = {
  async list(params?: Record<string, string | number>) {
    const response = await api.get<ApiEnvelope<Player[]>>("/players", { params });
    return response.data;
  },
  async profile(playerId: number) {
    const response = await api.get<
      ApiEnvelope<{
        player: Player;
        recent_matches: Match[];
        recent_assessments: PhysicalAssessment[];
        active_nutrition_plan: NutritionPlan | null;
      }>
    >(`/players/${playerId}/profile`);
    return response.data;
  },
  async statistics(playerId: number) {
    const response = await api.get<ApiEnvelope<Record<string, number>>>(`/players/${playerId}/statistics`);
    return response.data;
  }
};
