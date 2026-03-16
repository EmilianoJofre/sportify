import { useQuery } from "@tanstack/react-query";
import { playersApi } from "@/api/players";

export function usePlayers(filters?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["players", filters ?? {}],
    queryFn: () => playersApi.list(filters)
  });
}

export function usePlayerProfile(playerId?: number) {
  return useQuery({
    queryKey: ["players", "profile", playerId],
    queryFn: () => playersApi.profile(playerId as number),
    enabled: Boolean(playerId)
  });
}

export function usePlayerStatistics(playerId?: number) {
  return useQuery({
    queryKey: ["players", "statistics", playerId],
    queryFn: () => playersApi.statistics(playerId as number),
    enabled: Boolean(playerId)
  });
}
