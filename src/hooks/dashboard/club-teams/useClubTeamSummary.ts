import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { clubTeamKeys } from "@/lib/react-query/keys/clubTeamKeys";
import { fetchClubTeamSummary } from "@/lib/api/club-team";

interface UseClubTeamOptions {
  clubId: string;
  teamId: string;
  enabled?: boolean;
}

export function useClubTeamSummary({
  clubId,
  teamId,
  enabled = true,
}: UseClubTeamOptions) {
  const query = useQuery({
    queryKey: clubTeamKeys.summary(clubId, teamId),
    queryFn: () => fetchClubTeamSummary(clubId, teamId),
    enabled: enabled && !!clubId && !!teamId,
    ...queryConfig,
  });

  return {
    ...query,
    clubTeamSummary: query.data ?? null,
  };
}
