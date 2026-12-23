import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { clubTeamKeys } from "@/lib/react-query/keys/clubTeamKeys";
import { fetchClubTeamEdit } from "@/lib/api/club-team";

export function useClubTeamEdit(clubId: string, enabled = true) {
  const query = useQuery({
    queryKey: clubTeamKeys.edit(clubId),
    queryFn: () => fetchClubTeamEdit(clubId),
    enabled: enabled && !!clubId,
    ...queryConfig,
  });

  return {
    ...query,
    editClubTeams: query.data ?? [],
  };
}
