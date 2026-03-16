import { api } from "./axios";
import type { ApiEnvelope, NutritionPlan } from "@/types";

export const nutritionApi = {
  async list(params?: Record<string, string | number | boolean>) {
    const response = await api.get<ApiEnvelope<NutritionPlan[]>>("/nutrition_plans", { params });
    return response.data;
  }
};
