import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { clubTeamKeys } from "@/lib/react-query/keys/clubTeamKeys";
import { fetchClubTeamsForEdit } from "@/lib/api/club-team";

export function useClubTeamsForEdit(clubId: string, enabled = true) {
  const query = useQuery({
    queryKey: clubTeamKeys.edit(clubId),
    queryFn: () => fetchClubTeamsForEdit(clubId),
    enabled: enabled && !!clubId,
    ...queryConfig,
  });

  return {
    ...query,
    clubTeamsForEdit: query.data ?? [],
  };
}
