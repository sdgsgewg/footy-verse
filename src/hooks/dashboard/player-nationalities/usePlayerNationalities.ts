import { fetchPlayerNationalities } from "@/lib/api/player-nationality";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { playerNationalityKeys } from "@/lib/react-query/keys/playerNationalityKeys";
import { useQuery } from "@tanstack/react-query";

export function usePlayerNationalities(playerId: string, enabled = true) {
  const query = useQuery({
    queryKey: playerNationalityKeys.list(playerId),
    queryFn: () => fetchPlayerNationalities(playerId),
    enabled: enabled && !!playerId,
    ...queryConfig,
  });

  return {
    ...query,
    playerNationalities: query.data ?? [],
  };
}
