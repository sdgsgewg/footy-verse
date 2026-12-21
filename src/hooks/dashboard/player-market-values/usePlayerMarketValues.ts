import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { PlayerMarketValueQuery } from "@/types/player-market-value";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";
import { fetchPlayerMarketValues } from "@/lib/api/player-market-value";

interface UsePlayerMarketValuesOptions {
  playerId?: string;
  params?: PlayerMarketValueQuery;
  enabled?: boolean;
}

export function usePlayerMarketValues({
  playerId,
  params,
  enabled = true,
}: UsePlayerMarketValuesOptions) {
  const query = useQuery({
    queryKey: playerMarketValueKeys.list(playerId ?? "", params),
    queryFn: () => fetchPlayerMarketValues(playerId!),
    enabled: enabled && !!playerId,
    ...queryConfig,
  });

  return {
    playerMarketValues: query.data ?? [],
    loading: query.isLoading,
    retrying: query.isRefetching,
    loadError: query.error ?? null,
    retryLoad: query.refetch,
  };
}
