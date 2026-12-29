"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { useClubFilter, useClubs } from "@/hooks/clubs";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { CrudListPage } from "@/components/templates/crud";
import { useClubActions } from "@/hooks/dashboard/clubs";
import { createSortHandler } from "@/lib/utils/crud";
import { useFilterSync } from "@/hooks/filter";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ClubFilterContent } from "@/components/clubs/filter";
import { ClubFilter } from "@/types/club";
import { useCrudFilterDialog } from "@/hooks/crud/useCrudFilterDialog";
import { createClubColumns } from "@/components/dashboard/clubs/columns/club-columns";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

export default function ClubsManagementPage() {
  const { tCommon, tCommonTableColumns } = useCommonTranslations();
  const { tTableColumns } = useDashboardTranslations("club");

  const { getTitle } = useCrudPageTitle();

  const {
    filters,
    defaultFilters,
    debouncedFilters,
    updateFilter,
    updateFiltersPartial,
    goToPage,
    changeLimit,
    syncUrl,
  } = useClubFilter();

  const {
    filterOpen,
    setFilterOpen,
    draftFilters,
    updateDraftFilter,
    openFilter,
    applyFilter,
    resetFilter,
  } = useCrudFilterDialog<ClubFilter>(
    filters,
    updateFiltersPartial,
    defaultFilters,
  );

  const {
    clubs,
    limit,
    totalPages,
    total,
    loading,
    loadError,
    retrying,
    retryLoad,
  } = useClubs({
    ...debouncedFilters,
    search: debouncedFilters.search || undefined,
  });

  const {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = useClubActions();

  const columns = createClubColumns({
    shortName: tCommonTableColumns("name"),
    nationality: tTableColumns("nationality"),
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
      title={getTitle("list", "club")}
      loading={loading}
      data={clubs}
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
        onFilter: openFilter,
      }}
      filter={{
        content: (
          <ClubFilterContent
            filters={draftFilters}
            updateFilter={updateDraftFilter}
            showLabel
          />
        ),
        open: filterOpen,
        onOpenChange: setFilterOpen,
        onApply: applyFilter,
        onReset: resetFilter,
      }}
      sorting={{
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
        onSort: handleSort,
      }}
      pagination={{
        page: filters.page,
        limit,
        totalPages,
        totalItems: total,
        loading,
        onPageChange: goToPage,
        onLimitChange: changeLimit,
      }}
    />
  );
}
