import { NationalityImageLabel } from "@/components/shared/tables/cells";
import { AgeGroup } from "@/enums/AgeGroup";
import { Gender } from "@/enums/Gender";
import { NationalTeamType } from "@/enums/NationalTeamType";
import { getAgeGroupLabel, getGenderLabel } from "@/lib/constants/labels";
import { getNationalTeamTypeLabel } from "@/lib/national-teams/labels";
import { NationalTeamListItem } from "@/types/national-team";
import { DataColumn } from "@/types/table";
import { Translate } from "@/types/translate";

export type NationalTeamColumnKey = "name" | "gender" | "ageGroup" | "teamType";

type NationalTeamColumnLabels = {
  name: string;
  gender: string;
  ageGroup: string;
  teamType: string;
};

export function createNationalTeamColumns(
  t: Translate,
  labels: NationalTeamColumnLabels,
  visibleColumns?: NationalTeamColumnKey[],
): DataColumn<NationalTeamListItem>[] {
  const columns: Record<
    NationalTeamColumnKey,
    DataColumn<NationalTeamListItem>
  > = {
    name: {
      key: "name",
      label: labels.name,
      className: "min-w-[320px]",

      render: (team) => (
        <NationalityImageLabel imageUrl={team.imageUrl} label={team.name} />
      ),
    },

    gender: {
      key: "gender",
      label: labels.gender,

      render: (team) => getGenderLabel(team.gender as Gender, t),
    },

    ageGroup: {
      key: "ageGroup",
      label: labels.ageGroup,

      render: (team) => getAgeGroupLabel(team.ageGroup as AgeGroup, t),
    },

    teamType: {
      key: "teamType",
      label: labels.teamType,

      render: (team) =>
        getNationalTeamTypeLabel(team.teamType as NationalTeamType, t),
    },
  };

  const defaultTableColumns: NationalTeamColumnKey[] = [
    "name",
    "gender",
    "ageGroup",
    "teamType",
  ];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
