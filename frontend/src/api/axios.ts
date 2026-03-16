import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { ApiEnvelope, AuthMeta, AuthPayload, SessionPayload } from "@/types";
import { useAuthStore } from "@/store/authStore";
import { API_URL } from "@/utils/constants";

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const rawClient = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json"
  }
});

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json"
  }
});

let refreshPromise: Promise<SessionPayload | null> | null = null;

function mapSessionResponse(response: ApiEnvelope<AuthPayload>) {
  const meta = response.meta as unknown as AuthMeta;

  return {
    accessToken: meta.access_token,
    refreshToken: meta.refresh_token,
    expiresAt: meta.expires_at,
    user: response.data.user,
    player: response.data.player ?? null
  } satisfies SessionPayload;
}

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig;

    if (error.response?.status !== 401 || originalRequest?._retry) {
      return Promise.reject(error);
    }

    const { refreshToken, clearSession, setSession } = useAuthStore.getState();
    if (!refreshToken) {
      clearSession();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (!refreshPromise) {
      refreshPromise = rawClient
        .post<ApiEnvelope<AuthPayload>>("/auth/refresh", { refresh_token: refreshToken })
        .then((response) => {
          const session = mapSessionResponse(response.data);
          setSession(session);
          return session;
        })
        .catch((refreshError) => {
          clearSession();
          throw refreshError;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    const session = await refreshPromise;
    if (!session) {
      return Promise.reject(error);
    }

    originalRequest.headers.Authorization = `Bearer ${session.accessToken}`;
    return api(originalRequest);
  }
);

export { mapSessionResponse };
