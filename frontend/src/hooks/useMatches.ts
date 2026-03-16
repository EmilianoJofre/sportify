import { useQuery } from "@tanstack/react-query";
import { matchesApi } from "@/api/matches";

export function useMatches(filters?: Record<string, string | number>) {
  return useQuery({
    queryKey: ["matches", filters ?? {}],
    queryFn: () => matchesApi.list(filters)
  });
}
