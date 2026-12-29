"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { CrudListPage } from "@/components/templates/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useFilterSync } from "@/hooks/filter";
import { useCompetitionActions } from "@/hooks/dashboard/competitions";
import { useCompetitionFilter, useCompetitions } from "@/hooks/competitions";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { createSortHandler } from "@/lib/utils/crud";
import { CompetitionFilter } from "@/types/competition";
import { CompetitionFilterContent } from "@/components/competitions/filter";
import { useCrudFilterDialog } from "@/hooks/crud/useCrudFilterDialog";
import { createCompetitionColumns } from "@/components/dashboard/competitions/columns/competition-columns";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

export default function PlayersManagementPage() {
  const { t, tCommon, tCommonTableColumns } = useCommonTranslations();
  const { tTableColumns } = useDashboardTranslations("competition");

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
  } = useCompetitionFilter();

  const {
    filterOpen,
    setFilterOpen,
    draftFilters,
    updateDraftFilter,
    openFilter,
    applyFilter,
    resetFilter,
  } = useCrudFilterDialog<CompetitionFilter>(
    filters,
    updateFiltersPartial,
    defaultFilters,
  );

  const {
    competitions,
    limit,
    totalPages,
    total,
    loading,
    retrying,
    loadError,
    retryLoad,
  } = useCompetitions({
    ...debouncedFilters,
    search: debouncedFilters.search || undefined,
  });

  const {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = useCompetitionActions();

  const columns = createCompetitionColumns(t, {
    name: tCommonTableColumns("name"),
    category: tCommonTableColumns("category"),
    scope: tTableColumns("scope"),
    participantType: tTableColumns("participant"),
    gender: tCommonTableColumns("gender"),
    location: tTableColumns("location"),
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
      title={getTitle("list", "competition")}
      loading={loading}
      data={competitions}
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
          <CompetitionFilterContent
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
