"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { useTranslations } from "next-intl";
import { CrudListPage } from "@/components/templates/crud";
import { createSortHandler } from "@/lib/utils/crud";
import { useFilterSync } from "@/hooks/filter";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import useRegionFilter from "@/hooks/dashboard/regions/useRegionFilter";
import { useRegionActions, useRegions } from "@/hooks/dashboard/regions";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { createRegionColumns } from "@/components/dashboard/regions/columns/region-columns";

export default function Page() {
  const { tCommon, tCommonTableColumns } = useCommonTranslations();

  const { tTableColumns } = useDashboardTranslations("region");

  const tRegionType = useTranslations(
    "dashboard.regions.form.options.regionType",
  );

  const { getTitle } = useCrudPageTitle();

  const {
    filters,
    debouncedFilters,
    updateFilter,
    updateFiltersPartial,
    syncUrl,
  } = useRegionFilter();

  const { regions, loading, loadError, retrying, retryLoad } = useRegions({
    ...debouncedFilters,
    search: debouncedFilters.search || undefined,
  });

  const {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = useRegionActions();

  const columns = createRegionColumns(tRegionType, {
    name: tCommonTableColumns("name"),
    regionType: tTableColumns("regionType"),
    parentRegion: tTableColumns("parentRegion"),
  });

  const handleSort = createSortHandler({
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    updateFiltersPartial,
  });

  // Sync URL on filter
  useFilterSync(debouncedFilters, syncUrl);

  return (
    <CrudListPage
      title={getTitle("list", "region")}
      loading={loading}
      data={regions}
      columns={columns}
      headerContent={
        isLikelyConnectionError(loadError) ? (
          <ConnectionErrorAlert retrying={retrying} onRetry={retryLoad} />
        ) : undefined
      }
      actions={{
        onCreate: handleCreate,
        onView: handleView,
        onEdit: handleEdit,
        onDelete: handleDelete,
        getDeleteDescription,
      }}
      toolbar={{
        searchValue: filters.search,
        searchPlaceholder: tCommon("search.placeholder"),
        onSearchChange: (value) => updateFilter("search", value),
      }}
      sorting={{
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        onSort: handleSort,
      }}
    />
  );
}
