import {
  ConfederationImageLabel,
  NationalityImageLabel,
  RegionImageLabel,
} from "@/components/shared/tables/cells";
import { NationalityListItem } from "@/types/nationality";
import { DataColumn } from "@/types/table";

export type NationalityColumnKey =
  | "name"
  | "fifaCode"
  | "confederation"
  | "region"
  | "subregion";

type NationalityColumnLabels = {
  name: string;
  fifaCode: string;
  confederation: string;
  region: string;
  subregion: string;
};

export function createNationalityColumns(
  labels: NationalityColumnLabels,
  visibleColumns?: NationalityColumnKey[],
): DataColumn<NationalityListItem>[] {
  const columns: Record<
    NationalityColumnKey,
    DataColumn<NationalityListItem>
  > = {
    name: {
      key: "name",
      label: labels.name,

      render: (nationality) => (
        <NationalityImageLabel
          imageUrl={nationality.imageUrl}
          label={nationality.name}
        />
      ),
    },

    fifaCode: {
      key: "fifaCode",
      label: labels.fifaCode,
      sortable: true,

      render: (nationality) => nationality.fifaCode,
    },

    confederation: {
      key: "confederation",
      label: labels.confederation,

      render: (nationality) =>
        nationality.confederation ? (
          <ConfederationImageLabel
            imageUrl={nationality.confederation.imageUrl}
            label={nationality.confederation.name}
          />
        ) : (
          "-"
        ),
    },

    region: {
      key: "region",
      label: labels.region,

      render: (nationality) =>
        nationality.region ? (
          <RegionImageLabel
            imageUrl={nationality.region.imageUrl}
            label={nationality.region.name}
          />
        ) : (
          "-"
        ),
    },

    subregion: {
      key: "subregion",
      label: labels.subregion,

      render: (nationality) =>
        nationality.subregion ? (
          <RegionImageLabel
            imageUrl={nationality.subregion.imageUrl}
            label={nationality.subregion.name}
          />
        ) : (
          "-"
        ),
    },
  };

  const defaultTableColumns: NationalityColumnKey[] = [
    "name",
    "fifaCode",
    "confederation",
    "region",
    "subregion",
  ];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
