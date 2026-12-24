import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { nationalTeamKeys } from "@/lib/react-query/keys";
import { fetchNationalTeamOptions } from "@/lib/api/national-team";

export function useNationalTeamOptions() {
  const { data, isLoading, isRefetching, error, refetch } = useQuery({
    queryKey: nationalTeamKeys.options(),
    queryFn: fetchNationalTeamOptions,
    ...queryConfig,
  });

  return {
    nationalTeamOptions: data ?? [],

    loading: isLoading,
    retrying: isRefetching,

    loadError: error ?? null,
    retryLoad: refetch,
  };
}
