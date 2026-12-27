"use client";

import { ComboboxField } from "@/components/shared/fields";
import { useConfederationOptions } from "@/hooks/confederations/useConfederationOptions";
import {} from "@/hooks/crud";
import { useSubregionOptions } from "@/hooks/dashboard/regions";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { NationalityFilter } from "@/types/nationality";

interface NationalityFilterContentProps {
  filters: NationalityFilter;
  updateFilter: <K extends keyof NationalityFilter>(
    key: K,
    value: NationalityFilter[K],
  ) => void;
  showLabel?: boolean;
}

export default function NationalityFilterContent({
  filters,
  updateFilter,
  showLabel = false,
}: NationalityFilterContentProps) {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("nationality");

  const { confederationOptions, loading: isConfederationLoading } =
    useConfederationOptions();

  const { subregionOptions, loading: isSubregionOptionsLoading } =
    useSubregionOptions();

  return (
    <>
      {/* Confederation */}
      <ComboboxField
        label={showLabel ? tCommonLabels("confederation") : undefined}
        name={`confederation`}
        entityKey="confederation"
        options={confederationOptions}
        loading={isConfederationLoading}
        placeholder={tCommonPlaceholders("confederation")}
        value={filters.confederationId || null}
        onChange={(value) => updateFilter("confederationId", value)}
      />

      {/* Subregion */}
      <ComboboxField
        label={showLabel ? tLabels("subregion") : undefined}
        name={`subregion`}
        entityKey="region"
        options={subregionOptions}
        loading={isSubregionOptionsLoading}
        placeholder={tPlaceholders("subregion")}
        value={filters.subregionId || null}
        onChange={(value) => updateFilter("subregionId", value)}
      />
    </>
  );
}
