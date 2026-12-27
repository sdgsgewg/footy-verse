import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { nationalTeamKeys } from "@/lib/react-query/keys/nationalTeamKeys";
import { fetchNationalTeamsForEdit } from "@/lib/api/national-team";

export function useNationalTeamsForEdit(nationId: string, enabled = true) {
  const query = useQuery({
    queryKey: nationalTeamKeys.edit(nationId),
    queryFn: () => fetchNationalTeamsForEdit(nationId),
    enabled: enabled && !!nationId,
    ...queryConfig,
  });

  return {
    ...query,
    nationalTeamsForEdit: query.data ?? [],
  };
}
