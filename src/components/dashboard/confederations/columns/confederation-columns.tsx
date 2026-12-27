import {
  ConfederationImageLabel,
  RegionImageLabel,
} from "@/components/shared/tables/cells";
import { formatLocaleDate } from "@/lib/utils/date";
import { ConfederationListItem } from "@/types/confederation";
import { DataColumn } from "@/types/table";

export type ConfederationColumnKey = "name" | "founded" | "region";

type ConfederationColumnLabels = {
  name: string;
  founded: string;
  region: string;
};

export function createConfederationColumns(
  locale: string,
  labels: ConfederationColumnLabels,
  visibleColumns?: ConfederationColumnKey[],
): DataColumn<ConfederationListItem>[] {
  const columns: Record<
    ConfederationColumnKey,
    DataColumn<ConfederationListItem>
  > = {
    name: {
      key: "name",
      label: labels.name,
      className: "min-w-[300px]",

      render: (confederation) => (
        <ConfederationImageLabel
          imageUrl={confederation.imageUrl}
          label={confederation.name}
        />
      ),

      sortable: true,
    },

    founded: {
      key: "founded",
      label: labels.founded,

      render: (confederation) =>
        confederation.founded ? (
          formatLocaleDate(confederation.founded, locale)
        ) : (
          <span>-</span>
        ),

      sortable: true,
    },

    region: {
      key: "region",
      label: labels.region,
      className: "min-w-[200px]",

      render: (confederation) => (
        <RegionImageLabel
          imageUrl={confederation.region.imageUrl}
          label={confederation.region.name}
        />
      ),
    },
  };

  const defaultTableColumns: ConfederationColumnKey[] = [
    "name",
    "founded",
    "region",
  ];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
