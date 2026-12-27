"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { PlayerMarketValueListItem } from "@/types/player-market-value";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { formatEuroValue } from "@/lib/formatters/currency";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerMarketValues: PlayerMarketValueListItem[];
  loading?: boolean;
}

const PlayerMarketValueHistoryTable = ({
  playerMarketValues,
  loading,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations("playerMarketValue");

  const locale = useLocale();

  const columns: DataColumn<PlayerMarketValueListItem>[] = [
    {
      key: "date",
      label: tTableColumns("date"),
      render: (pmv) => formatLocaleDate(pmv.date, locale),
    },

    {
      key: "marketValue",
      label: tTableColumns("marketValue"),
      render: (pmv) => formatEuroValue(pmv.marketValue),
    },

    {
      key: "clubTeam",
      label: tTableColumns("club"),

      render: (pmv) =>
        pmv.clubTeam ? (
          <ClubImageLabel
            imageUrl={pmv.clubTeam.imageUrl}
            label={pmv.clubTeam.name}
          />
        ) : (
          "-"
        ),
    },

    {
      key: "playerAge",
      label: tTableColumns("age"),
      render: (pmv) => pmv.playerAge,
    },
  ];

  return (
    <DataTable data={playerMarketValues} columns={columns} loading={loading} />
  );
};

export default PlayerMarketValueHistoryTable;
