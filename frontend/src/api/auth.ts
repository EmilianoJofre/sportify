import { api, mapSessionResponse } from "./axios";
import type { ApiEnvelope, AuthPayload, SessionPayload } from "@/types";
import type { LoginFormValues, RegisterFormValues } from "@/utils/validators";

export const authApi = {
  async login(payload: LoginFormValues): Promise<SessionPayload> {
    const response = await api.post<ApiEnvelope<AuthPayload>>("/auth/login", payload);
    return mapSessionResponse(response.data);
  },
  async register(payload: RegisterFormValues): Promise<SessionPayload> {
    const response = await api.post<ApiEnvelope<AuthPayload>>("/auth/register", payload);
    return mapSessionResponse(response.data);
  },
  async me(): Promise<AuthPayload> {
    const response = await api.get<ApiEnvelope<AuthPayload>>("/auth/me");
    return response.data.data;
  }
};
