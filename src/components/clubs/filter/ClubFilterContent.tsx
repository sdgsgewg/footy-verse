"use client";

import { ComboboxField } from "@/components/shared/fields";
import { useNationalityOptions } from "@/hooks/nationalities";
import { useDashboardTranslations } from "@/hooks/translations";
import { ClubFilter } from "@/types/club";

interface ClubFilterContentProps {
  filters: ClubFilter;
  updateFilter: <K extends keyof ClubFilter>(
    key: K,
    value: ClubFilter[K],
  ) => void;
  showLabel?: boolean;
}

export default function ClubFilterContent({
  filters,
  updateFilter,
  showLabel = false,
}: ClubFilterContentProps) {
  const { tLabels, tPlaceholders } = useDashboardTranslations("club");

  const { nationalityOptions, loading: isNationalityOptionsLoading } =
    useNationalityOptions();

  return (
    <>
      {/* Nationality */}
      <ComboboxField
        label={showLabel ? tLabels("nation") : undefined}
        name={`nationality`}
        entityKey="nationality"
        options={nationalityOptions}
        loading={isNationalityOptionsLoading}
        placeholder={tPlaceholders("nation")}
        value={filters.nationId || null}
        onChange={(value) => updateFilter("nationId", value)}
      />
    </>
  );
}
