import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";
import { fetchPlayerMarketValueEdit } from "@/lib/api/player-market-value";

export function usePlayerMarketValueEdit(playerId: string, enabled = true) {
  const query = useQuery({
    queryKey: playerMarketValueKeys.edit(playerId),
    queryFn: () => fetchPlayerMarketValueEdit(playerId!),
    enabled: enabled && !!playerId,
    ...queryConfig,
  });

  return {
    editPlayerMarketValues: query.data ?? [],
    loading: query.isLoading,
    retrying: query.isRefetching,
    loadError: query.error ?? null,
    retryLoad: query.refetch,
  };
}
