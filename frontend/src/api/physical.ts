import { api } from "./axios";
import type { ApiEnvelope, PhysicalAssessment } from "@/types";

export const physicalApi = {
  async list(params?: Record<string, string | number>) {
    const response = await api.get<ApiEnvelope<PhysicalAssessment[]>>("/physical_assessments", { params });
    return response.data;
  }
};
