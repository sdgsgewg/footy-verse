import { useQuery } from "@tanstack/react-query";
import { queryConfig } from "@/lib/react-query/config/queryConfig";
import { regionKeys } from "@/lib/react-query/keys/regionKeys";
import { fetchSubregionOptions } from "@/lib/api/region";

export function useSubregionOptions() {
  const { data, isLoading, isRefetching, error, refetch } = useQuery({
    queryKey: regionKeys.subregionOptions(),
    queryFn: fetchSubregionOptions,
    ...queryConfig,
  });

  return {
    subregionOptions: data ?? [],

    loading: isLoading,
    retrying: isRefetching,

    loadError: error ?? null,
    retryLoad: refetch,
  };
}
