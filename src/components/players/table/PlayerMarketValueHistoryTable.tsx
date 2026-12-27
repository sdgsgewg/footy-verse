"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { PlayerMarketValueListItem } from "@/types/player-market-value";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { formatEuroValue } from "@/lib/formatters/currency";
import { useDashboardTranslations } from "@/hooks/translations";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerMarketValues } from "@/hooks/dashboard/player-market-values";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerMarketValueHistoryTable = ({ playerLookup }: Props) => {
  const { tTableColumns } = useDashboardTranslations("playerMarketValue");

  const { playerMarketValues, isLoading } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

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
    <DataTable
      data={playerMarketValues}
      loading={isLoading}
      columns={columns}
    />
  );
};

export default PlayerMarketValueHistoryTable;
