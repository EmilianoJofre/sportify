import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Player, SessionPayload, User } from "@/types";
import { AUTH_STORAGE_KEY } from "@/utils/constants";

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: string | null;
  currentUser: User | null;
  currentPlayer: Player | null;
  hydrated: boolean;
  setSession: (payload: SessionPayload) => void;
  updateUser: (user: User, player: Player | null) => void;
  clearSession: () => void;
  setHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      expiresAt: null,
      currentUser: null,
      currentPlayer: null,
      hydrated: false,
      setSession: ({ accessToken, refreshToken, expiresAt, user, player }) =>
        set({
          accessToken,
          refreshToken,
          expiresAt,
          currentUser: user,
          currentPlayer: player
        }),
      updateUser: (user, player) =>
        set({
          currentUser: user,
          currentPlayer: player
        }),
      clearSession: () =>
        set({
          accessToken: null,
          refreshToken: null,
          expiresAt: null,
          currentUser: null,
          currentPlayer: null
        }),
      setHydrated: (value) => set({ hydrated: value })
    }),
    {
      name: AUTH_STORAGE_KEY,
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
        currentUser: state.currentUser,
        currentPlayer: state.currentPlayer
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      }
    }
  )
);
