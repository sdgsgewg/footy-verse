import { fetchPlayerPositions } from "@/lib/api/player-position";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { playerPositionKeys } from "@/lib/react-query/keys/playerPositionKeys";
import { useQuery } from "@tanstack/react-query";

export function usePlayerPositions(playerId: string, enabled = true) {
  const query = useQuery({
    queryKey: playerPositionKeys.list(playerId),
    queryFn: () => fetchPlayerPositions(playerId),
    enabled: enabled && !!playerId,
    ...queryConfig,
  });

  return {
    ...query,
    playerPositions: query.data ?? null,
  };
}
