import { RegionImageLabel } from "@/components/shared/tables/cells";
import { RegionType } from "@/enums/RegionType";
import { getRegionTypeLabel } from "@/lib/regions/labels";
import { RegionListItem } from "@/types/region";
import { DataColumn } from "@/types/table";
import { Translate } from "@/types/translate";

export type RegionColumnKey = "name" | "regionType" | "parentRegion";

type RegionColumnLabels = {
  name: string;
  regionType: string;
  parentRegion: string;
};

export function createRegionColumns(
  tRegionType: Translate,
  labels: RegionColumnLabels,
  visibleColumns?: RegionColumnKey[],
): DataColumn<RegionListItem>[] {
  const columns: Record<RegionColumnKey, DataColumn<RegionListItem>> = {
    name: {
      key: "name",
      label: labels.name,
      className: "min-w-[300px]",

      render: (region) => (
        <RegionImageLabel imageUrl={region.imageUrl} label={region.name} />
      ),

      sortable: true,
    },

    regionType: {
      key: "regionType",
      label: labels.regionType,
      className: "min-w-[300px]",

      render: (region) =>
        getRegionTypeLabel(region.regionType as RegionType, tRegionType),

      sortable: true,
    },

    parentRegion: {
      key: "parentRegion",
      label: labels.parentRegion,
      className: "min-w-[200px]",

      render: (region) => (
        <>
          {region.parentRegion || region.parentRegion !== null ? (
            <RegionImageLabel
              imageUrl={region.parentRegion.imageUrl}
              label={region.parentRegion.name}
            />
          ) : (
            <span>-</span>
          )}
        </>
      ),
    },
  };

  const defaultTableColumns: RegionColumnKey[] = [
    "name",
    "regionType",
    "parentRegion",
  ];

  const selectedColumns = visibleColumns ?? defaultTableColumns;

  return selectedColumns.map((columnKey) => columns[columnKey]);
}
