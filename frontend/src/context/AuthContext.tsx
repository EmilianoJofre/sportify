import { createContext, startTransition, useContext, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/api/auth";
import { useAuthStore } from "@/store/authStore";
import type { Player, User } from "@/types";

interface AuthContextValue {
  isReady: boolean;
  isAuthenticated: boolean;
  user: User | null;
  player: Player | null;
}

const AuthContext = createContext<AuthContextValue>({
  isReady: false,
  isAuthenticated: false,
  user: null,
  player: null
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useAuthStore((state) => state.hydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const refreshToken = useAuthStore((state) => state.refreshToken);
  const expiresAt = useAuthStore((state) => state.expiresAt);
  const user = useAuthStore((state) => state.currentUser);
  const player = useAuthStore((state) => state.currentPlayer);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  const meQuery = useQuery({
    queryKey: ["auth", "me"],
    queryFn: authApi.me,
    enabled: hydrated && Boolean(accessToken),
    retry: false,
    staleTime: 60_000
  });

  useEffect(() => {
    if (!hydrated || !accessToken) return;
    if (meQuery.isSuccess) {
      startTransition(() => {
        setSession({
          accessToken,
          refreshToken: refreshToken ?? "",
          expiresAt: expiresAt ?? "",
          user: meQuery.data.user,
          player: meQuery.data.player ?? null
        });
      });
    }

    if (meQuery.isError) {
      clearSession();
    }
  }, [accessToken, clearSession, expiresAt, hydrated, meQuery.data, meQuery.isError, meQuery.isSuccess, refreshToken, setSession]);

  const isReady = hydrated && (!accessToken || meQuery.isSuccess || meQuery.isError);

  return (
    <AuthContext.Provider
      value={{
        isReady,
        isAuthenticated: Boolean(accessToken),
        user,
        player
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  return useContext(AuthContext);
}
