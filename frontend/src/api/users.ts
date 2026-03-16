import { api } from "./axios";
import type { ApiEnvelope, AuthPayload, User } from "@/types";
import type { ProfileFormValues } from "@/utils/validators";

export const usersApi = {
  async list(params?: Record<string, string | number | boolean>) {
    const response = await api.get<ApiEnvelope<User[]>>("/users", { params });
    return response.data;
  },
  async update(userId: number, payload: ProfileFormValues) {
    const response = await api.patch<ApiEnvelope<User>>(`/users/${userId}`, {
      user: payload
    });
    return response.data;
  },
  async me(): Promise<AuthPayload> {
    const response = await api.get<ApiEnvelope<AuthPayload>>("/auth/me");
    return response.data.data;
  }
};
