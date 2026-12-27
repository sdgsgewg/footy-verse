import {
  ClubImageLabel,
  NationalityImageLabel,
} from "@/components/shared/tables/cells";
import { ClubListItem } from "@/types/club";
import { DataColumn } from "@/types/table";

export type ClubColumnKey = "shortName" | "nationality";

type ClubColumnLabels = {
  shortName: string;
  nationality: string;
};

export function createClubColumns(
  labels: ClubColumnLabels,
  visibleColumns?: ClubColumnKey[],
): DataColumn<ClubListItem>[] {
  const columns: Record<ClubColumnKey, DataColumn<ClubListItem>> = {
    shortName: {
      key: "shortName",
      label: labels.shortName,
      className: "min-w-[300px]",

      render: (club) => (
        <ClubImageLabel imageUrl={club.imageUrl} label={club.shortName} />
      ),

      sortable: true,
    },

    nationality: {
      key: "nationality",
      label: labels.nationality,
      className: "min-w-[200px]",

      render: (club) =>
        club.nationality ? (
          <NationalityImageLabel
            imageUrl={club.nationality.imageUrl}
            label={club.nationality.name}
          />
        ) : (
          "-"
        ),
    },
  };

  const defaultTableColumns: ClubColumnKey[] = ["shortName", "nationality"];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
