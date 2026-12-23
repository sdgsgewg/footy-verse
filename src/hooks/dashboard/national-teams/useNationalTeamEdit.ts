import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { nationalTeamKeys } from "@/lib/react-query/keys/nationalTeamKeys";
import { fetchNationalTeamEdit } from "@/lib/api/national-team";

export function useNationalTeamEdit(nationId: string, enabled = true) {
  const query = useQuery({
    queryKey: nationalTeamKeys.edit(nationId),
    queryFn: () => fetchNationalTeamEdit(nationId),
    enabled: enabled && !!nationId,
    ...queryConfig,
  });

  return {
    ...query,
    editNationalTeams: query.data ?? [],
  };
}
