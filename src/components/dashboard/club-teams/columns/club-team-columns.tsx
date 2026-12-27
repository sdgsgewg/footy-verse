import { ClubImageLabel } from "@/components/shared/tables/cells";
import { AgeGroup } from "@/enums/AgeGroup";
import { Gender } from "@/enums/Gender";
import { SquadType } from "@/enums/SquadType";
import { getSquadTypeLabel } from "@/lib/clubs/labels";
import { getAgeGroupLabel, getGenderLabel } from "@/lib/constants/labels";
import { ClubTeamListItem } from "@/types/club-team";
import { DataColumn } from "@/types/table";
import { Translate } from "@/types/translate";

export type ClubTeamColumnKey = "name" | "gender" | "squadType" | "ageGroup";

type ClubTeamColumnLabels = {
  name: string;
  gender: string;
  squadType: string;
  ageGroup: string;
};

export function createClubTeamColumns(
  t: Translate,
  labels: ClubTeamColumnLabels,
  visibleColumns?: ClubTeamColumnKey[],
): DataColumn<ClubTeamListItem>[] {
  const columns: Record<ClubTeamColumnKey, DataColumn<ClubTeamListItem>> = {
    name: {
      key: "name",
      label: labels.name,
      className: "min-w-[300px]",

      render: (team) => (
        <ClubImageLabel imageUrl={team.imageUrl} label={team.name} />
      ),
    },

    gender: {
      key: "gender",
      label: labels.gender,

      render: (team) => getGenderLabel(team.gender as Gender, t),
    },

    squadType: {
      key: "squadType",
      label: labels.squadType,

      render: (team) => getSquadTypeLabel(team.squadType as SquadType, t),
    },

    ageGroup: {
      key: "ageGroup",
      label: labels.ageGroup,

      render: (team) => getAgeGroupLabel(team.ageGroup as AgeGroup, t),
    },
  };

  const defaultTableColumns: ClubTeamColumnKey[] = [
    "name",
    "gender",
    "squadType",
    "ageGroup",
  ];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
