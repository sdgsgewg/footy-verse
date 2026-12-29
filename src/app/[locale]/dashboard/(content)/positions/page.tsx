"use client";

import ConnectionErrorAlert from "@/components/feedback/ConnectionErrorAlert";
import { isLikelyConnectionError } from "@/lib/utils/connection-error";
import { CrudListPage } from "@/components/templates/crud";
import { DataColumn } from "@/types/table";
import { createSortHandler } from "@/lib/utils/crud";
import { useFilterSync } from "@/hooks/filter";
import usePositionFilter from "@/hooks/positions/usePositionFilter";
import { PositionFilter, PositionListItem } from "@/types/position";
import { usePositionActions, usePositions } from "@/hooks/dashboard/positions";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import PositionFilterContent from "@/components/dashboard/positions/PositionFilterContent";
import { useCrudFilterDialog } from "@/hooks/crud/useCrudFilterDialog";
import { useCommonTranslations } from "@/hooks/translations";

export default function Page() {
  const { tCommon, tCommonTableColumns } = useCommonTranslations();

  const { getTitle } = useCrudPageTitle();

  const {
    filters,
    defaultFilters,
    debouncedFilters,
    updateFilter,
    updateFiltersPartial,
    syncUrl,
  } = usePositionFilter();

  const {
    filterOpen,
    setFilterOpen,
    draftFilters,
    updateDraftFilter,
    openFilter,
    applyFilter,
    resetFilter,
  } = useCrudFilterDialog<PositionFilter>(
    filters,
    updateFiltersPartial,
    defaultFilters,
  );

  const { positions, loading, loadError, retrying, retryLoad } = usePositions({
    ...debouncedFilters,
    search: debouncedFilters.search || undefined,
  });

  const {
    handleCreate,
    handleReorder,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  } = usePositionActions();

  const columns: DataColumn<PositionListItem>[] = [
    {
      key: "name",
      label: tCommonTableColumns("name"),
      className: "min-w-[300px]",
      sortable: true,
    },

    {
      key: "categoryName",
      label: tCommonTableColumns("category"),
      className: "min-w-[200px]",
    },
  ];

  const handleSort = createSortHandler({
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    updateFiltersPartial,
  });

  // Sync URL on filter
  useFilterSync(debouncedFilters, syncUrl);

  return (
    <CrudListPage
      title={getTitle("list", "position")}
      loading={loading}
      data={positions}
      columns={columns}
      headerContent={
        isLikelyConnectionError(loadError) ? (
          <ConnectionErrorAlert retrying={retrying} onRetry={retryLoad} />
        ) : undefined
      }
      actions={{
        onCreate: handleCreate,
        onReorder: handleReorder,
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
          <PositionFilterContent
            filters={draftFilters}
            updateFilter={updateDraftFilter}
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
    />
  );
}
