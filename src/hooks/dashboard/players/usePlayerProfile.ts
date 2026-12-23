import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { fetchPlayerProfile } from "@/lib/api/player";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";

export function usePlayerProfile(id: string, enabled = true) {
  const query = useQuery({
    queryKey: playerKeys.profile(id),
    queryFn: () => fetchPlayerProfile(id),
    enabled: enabled && !!id,
    ...queryConfig,
  });

  return {
    ...query,
    playerProfile: query.data ?? null,
  };
}
