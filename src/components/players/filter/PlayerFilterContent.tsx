"use client";

import { ComboboxField } from "@/components/shared/fields";
import { usePlayerFilterOptions } from "@/hooks/players";
import { useDashboardTranslations } from "@/hooks/translations";
import { PlayerFilter } from "@/types/player";

interface PlayerFilterContentProps {
  filters: PlayerFilter;
  updateFilter: <K extends keyof PlayerFilter>(
    key: K,
    value: PlayerFilter[K],
  ) => void;
  showLabel?: boolean;
}

export default function PlayerFilterContent({
  filters,
  updateFilter,
  showLabel = false,
}: PlayerFilterContentProps) {
  const { tFilterFormLabels, tFilterFormPlaceholders } =
    useDashboardTranslations("player");

  const { positionOptions, nationalityOptions, clubTeamOptions, loading } =
    usePlayerFilterOptions();

  return (
    <>
      {/* Position */}
      <ComboboxField
        label={showLabel ? tFilterFormLabels("position") : undefined}
        name={`position`}
        entityKey="position"
        options={positionOptions}
        placeholder={tFilterFormPlaceholders("position")}
        loading={loading.position}
        value={filters.positionId || null}
        onChange={(value) => updateFilter("positionId", value)}
      />

      {/* Nationality */}
      <ComboboxField
        label={showLabel ? tFilterFormLabels("nation") : undefined}
        name={`nation`}
        entityKey="nationality"
        options={nationalityOptions}
        placeholder={tFilterFormPlaceholders("nation")}
        loading={loading.nationality}
        value={filters.nationId || null}
        onChange={(value) => updateFilter("nationId", value)}
      />

      {/* Club Team */}
      <ComboboxField
        label={showLabel ? tFilterFormLabels("club") : undefined}
        name={`club_team`}
        entityKey="club"
        options={clubTeamOptions}
        placeholder={tFilterFormPlaceholders("club")}
        loading={loading.clubTeam}
        value={filters.clubTeamId || null}
        onChange={(value) => updateFilter("clubTeamId", value)}
      />
    </>
  );
}
