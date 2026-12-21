"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { PlayerMarketValueListItem } from "@/types/player-market-value";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { formatEuroValue } from "@/lib/formatters/currency";

interface Props {
  playerMarketValues: PlayerMarketValueListItem[];
  loading?: boolean;
}

const PlayerMarketValueHistoryTable = ({
  playerMarketValues,
  loading,
}: Props) => {
  const tColumn = useTranslations("dashboard.playerMarketValues.table.columns");

  const locale = useLocale();

  const columns: DataColumn<PlayerMarketValueListItem>[] = [
    {
      key: "date",
      label: tColumn("date"),
      render: (pmv) => formatLocaleDate(pmv.date, locale),
    },

    {
      key: "marketValue",
      label: tColumn("marketValue"),
      render: (pmv) => formatEuroValue(pmv.marketValue),
    },

    {
      key: "clubTeam",
      label: tColumn("club"),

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
      label: tColumn("age"),
      render: (pmv) => pmv.playerAge,
    },
  ];

  return (
    <DataTable data={playerMarketValues} columns={columns} loading={loading} />
  );
};

export default PlayerMarketValueHistoryTable;
