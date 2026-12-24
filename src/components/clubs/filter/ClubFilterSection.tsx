import { SelectField } from "@/components/shared/fields";
import { useClubTeamOptions } from "@/hooks/club-teams";
import { GroupedPlayerFilter } from "@/types/player";
import { useTranslations } from "next-intl";

interface Props {
  filters: GroupedPlayerFilter;

  updateFilter: <K extends keyof GroupedPlayerFilter>(
    key: K,
    value: GroupedPlayerFilter[K],
  ) => void;
}

const ClubFilterSection = ({ filters, updateFilter }: Props) => {
  const tLabels = useTranslations("public.clubs.detail.filter.labels");
  const tPlaceholders = useTranslations(
    "public.clubs.detail.filter.placeholders",
  );

  const { clubTeamOptions, loading: isClubTeamOptionsLoading } =
    useClubTeamOptions();

  return (
    <div className="w-full">
      <SelectField
        label={tLabels("clubTeam")}
        name="club_team"
        value={filters.clubTeamId}
        placeholder={tPlaceholders("clubTeam")}
        loading={isClubTeamOptionsLoading}
        options={clubTeamOptions}
        onValueChange={(value) =>
          updateFilter("clubTeamId", value || undefined)
        }
        className="max-w-48"
      />
    </div>
  );
};

export default ClubFilterSection;
