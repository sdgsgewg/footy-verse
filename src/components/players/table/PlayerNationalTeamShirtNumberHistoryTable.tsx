"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { PlayerNationalTeamShirtNumberListItem } from "@/types/player-shirt-number";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerNationalTeamShirtNumbers: PlayerNationalTeamShirtNumberListItem[];
  loading?: boolean;
}

const PlayerNationalTeamShirtNumberHistoryTable = ({
  playerNationalTeamShirtNumbers,
  loading,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations("playerShirtNumber");

  const locale = useLocale();

  const columns: DataColumn<PlayerNationalTeamShirtNumberListItem>[] = [
    {
      key: "nationalTeam",
      label: tTableColumns("nationalTeam"),

      render: (psn) => (
        <ClubImageLabel
          imageUrl={psn.nationalTeam.imageUrl}
          label={psn.nationalTeam.name}
        />
      ),
    },

    {
      key: "shirtNumber",
      label: tTableColumns("shirtNumber"),
      render: (psn) => psn.shirtNumber,
    },

    {
      key: "startDate",
      label: tTableColumns("startDate"),
      render: (psn) => formatLocaleDate(psn.startDate, locale),
    },

    {
      key: "endDate",
      label: tTableColumns("endDate"),
      render: (psn) =>
        psn.endDate ? formatLocaleDate(psn.endDate, locale) : "-",
    },
  ];

  return (
    <DataTable
      data={playerNationalTeamShirtNumbers}
      columns={columns}
      loading={loading}
    />
  );
};

export default PlayerNationalTeamShirtNumberHistoryTable;
