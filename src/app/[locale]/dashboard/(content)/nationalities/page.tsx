"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { CrudListPage } from "@/components/templates/crud";
import { createSortHandler } from "@/lib/utils/crud";
import { useFilterSync } from "@/hooks/filter";
import { useNationalities, useNationalityFilter } from "@/hooks/nationalities";
import { useNationalityActions } from "@/hooks/dashboard/nationalities";
import { NationalityFilter } from "@/types/nationality";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import NationalityFilterContent from "@/components/nationalities/filter/NationalityFilterContent";
import { useCrudFilterDialog } from "@/hooks/crud/useCrudFilterDialog";
import { createNationalityColumns } from "@/components/dashboard/nationalities/columns/nationality-columns";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

export default function NationalitiesManagementPage() {
  const { tCommon, tCommonTableColumns } = useCommonTranslations();

  const { tTableColumns } = useDashboardTranslations("nationality");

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
  } = useNationalityFilter();

  const {
    filterOpen,
    setFilterOpen,
    draftFilters,
    updateDraftFilter,
    openFilter,
    applyFilter,
    resetFilter,
  } = useCrudFilterDialog<NationalityFilter>(
    filters,
    updateFiltersPartial,
    defaultFilters,
  );

  const {
    nationalities,
    limit,
    totalPages,
    total,
    loading,
    loadError,
    retrying,
    retryLoad,
  } = useNationalities({
    ...debouncedFilters,
    search: debouncedFilters.search || undefined,
  });

  const {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = useNationalityActions();

  const columns = createNationalityColumns({
    name: tCommonTableColumns("name"),
    fifaCode: tTableColumns("fifaCode"),
    confederation: tTableColumns("confederation"),
    region: tCommonTableColumns("region"),
    subregion: tTableColumns("subregion"),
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
      title={getTitle("list", "nationality")}
      loading={loading}
      data={nationalities}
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
          <NationalityFilterContent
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
