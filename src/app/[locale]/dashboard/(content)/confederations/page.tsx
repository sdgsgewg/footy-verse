"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { useLocale } from "next-intl";
import { CrudListPage } from "@/components/templates/crud";
import { createSortHandler } from "@/lib/utils/crud";
import { useFilterSync } from "@/hooks/filter";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  useConfederationActions,
  useConfederationFilter,
  useConfederations,
} from "@/hooks/dashboard/confederations";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { createConfederationColumns } from "@/components/dashboard/confederations/columns/confederation-columns";

export default function Page() {
  const { tCommon, tCommonTableColumns } = useCommonTranslations();

  const { tTableColumns } = useDashboardTranslations("confederation");

  const locale = useLocale();

  const { getTitle } = useCrudPageTitle();

  const {
    filters,
    debouncedFilters,
    updateFilter,
    updateFiltersPartial,
    syncUrl,
  } = useConfederationFilter();

  const { confederations, loading, loadError, retrying, retryLoad } =
    useConfederations({
      ...debouncedFilters,
      search: debouncedFilters.search || undefined,
    });

  const {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = useConfederationActions();

  const columns = createConfederationColumns(locale, {
    name: tCommonTableColumns("name"),
    founded: tTableColumns("founded"),
    region: tCommonTableColumns("region"),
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
      title={getTitle("list", "confederation")}
      loading={loading}
      data={confederations}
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
