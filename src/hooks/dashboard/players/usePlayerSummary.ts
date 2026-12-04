import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { fetchPlayerSummary } from "@/lib/api/player";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";

export function usePlayerSummary(id: string, enabled = true) {
  const query = useQuery({
    queryKey: playerKeys.summary(id),
    queryFn: () => fetchPlayerSummary(id!),
    enabled: enabled && !!id,
    ...queryConfig,
  });

  return {
    ...query,
    playerSummary: query.data ?? null,
  };
}
