import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { nationalTeamKeys } from "@/lib/react-query/keys";
import { fetchNationalTeamSummary } from "@/lib/api/national-team";

interface UseNationalTeamOptions {
  nationId: string;
  teamId: string;
  enabled?: boolean;
}

export function useNationalTeamSummary({
  nationId,
  teamId,
  enabled = true,
}: UseNationalTeamOptions) {
  const query = useQuery({
    queryKey: nationalTeamKeys.summary(nationId, teamId),
    queryFn: () => fetchNationalTeamSummary(nationId, teamId),
    enabled: enabled && !!nationId && !!teamId,
    ...queryConfig,
  });

  return {
    ...query,
    nationalTeamSummary: query.data ?? null,
  };
}
