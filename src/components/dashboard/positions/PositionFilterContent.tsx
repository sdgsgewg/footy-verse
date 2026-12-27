"use client";

import { SelectField } from "@/components/shared/fields";
import { usePositionCategoryOptions } from "@/hooks/dashboard/position-categories";
import { useDashboardTranslations } from "@/hooks/translations";
import { PositionFilter } from "@/types/position";

interface PositionFilterContentProps {
  filters: PositionFilter;
  updateFilter: <K extends keyof PositionFilter>(
    key: K,
    value: PositionFilter[K],
  ) => void;
}

export default function PositionFilterContent({
  filters,
  updateFilter,
}: PositionFilterContentProps) {
  const { tLabels, tPlaceholders } = useDashboardTranslations("position");

  const { positionCategoryOptions, loading: isPositionCategoryLoading } =
    usePositionCategoryOptions();

  return (
    <>
      {/* Position Category */}
      <SelectField
        label={tLabels("category")}
        name={`category`}
        placeholder={tPlaceholders("category")}
        loading={isPositionCategoryLoading}
        options={positionCategoryOptions}
        value={filters.categoryId || ""}
        onValueChange={(value) => updateFilter("categoryId", value)}
      />
    </>
  );
}
