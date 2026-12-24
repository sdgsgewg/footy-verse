import { useTranslations } from "next-intl";
import { SelectField } from "@/components/shared/fields";
import type { GroupedPlayerFilter } from "@/types/player";
import { useNationalTeamOptions } from "@/hooks/national-teams";

interface Props {
  filters: GroupedPlayerFilter;

  updateFilter: <K extends keyof GroupedPlayerFilter>(
    key: K,
    value: GroupedPlayerFilter[K],
  ) => void;
}

const NationalityFilterSection = ({ filters, updateFilter }: Props) => {
  const tLabels = useTranslations("public.nationalities.detail.filter.labels");
  const tPlaceholders = useTranslations(
    "public.nationalities.detail.filter.placeholders",
  );

  const { nationalTeamOptions, loading: isNationalTeamOptionsLoading } =
    useNationalTeamOptions();

  return (
    <div className="w-full">
      {/* National Team */}
      <SelectField
        label={tLabels("nationalTeam")}
        name="national_team"
        placeholder={tPlaceholders("nationalTeam")}
        loading={isNationalTeamOptionsLoading}
        options={nationalTeamOptions}
        value={filters.nationalTeamId ?? ""}
        onValueChange={(value) =>
          updateFilter("nationalTeamId", value || undefined)
        }
        className="max-w-48"
      />
    </div>
  );
};

export default NationalityFilterSection;
