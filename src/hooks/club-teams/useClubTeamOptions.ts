import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { clubTeamKeys } from "@/lib/react-query/keys";
import { fetchClubTeamOptions } from "@/lib/api/club-team";

export function useClubTeamOptions() {
  const { data, isLoading, isRefetching, error, refetch } = useQuery({
    queryKey: clubTeamKeys.options(),
    queryFn: fetchClubTeamOptions,
    ...queryConfig,
  });

  return {
    clubTeamOptions: data ?? [],

    loading: isLoading,
    retrying: isRefetching,

    loadError: error ?? null,
    retryLoad: refetch,
  };
}
