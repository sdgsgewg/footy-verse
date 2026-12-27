import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";
import { fetchPlayerMarketValuesForEdit } from "@/lib/api/player-market-value";

export function usePlayerMarketValuesForEdit(playerId: string, enabled = true) {
  const query = useQuery({
    queryKey: playerMarketValueKeys.edit(playerId),
    queryFn: () => fetchPlayerMarketValuesForEdit(playerId),
    enabled: enabled && !!playerId,
    ...queryConfig,
  });

  return {
    ...query,
    playerMarketValuesForEdit: query.data ?? [],
  };
}
