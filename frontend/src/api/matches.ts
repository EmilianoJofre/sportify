import { api } from "./axios";
import type { ApiEnvelope, Match } from "@/types";

export const matchesApi = {
  async list(params?: Record<string, string | number>) {
    const response = await api.get<ApiEnvelope<Match[]>>("/matches", { params });
    return response.data;
  }
};
