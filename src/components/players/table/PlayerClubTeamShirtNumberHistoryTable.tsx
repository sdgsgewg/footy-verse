"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { PlayerClubTeamShirtNumberListItem } from "@/types/player-shirt-number";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerClubTeamShirtNumbers: PlayerClubTeamShirtNumberListItem[];
  loading?: boolean;
}

const PlayerClubTeamShirtNumberHistoryTable = ({
  playerClubTeamShirtNumbers,
  loading,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations("playerShirtNumber");

  const locale = useLocale();

  const columns: DataColumn<PlayerClubTeamShirtNumberListItem>[] = [
    {
      key: "clubTeam",
      label: tTableColumns("clubTeam"),

      render: (psn) => (
        <ClubImageLabel
          imageUrl={psn.clubTeam.imageUrl}
          label={psn.clubTeam.name}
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
      data={playerClubTeamShirtNumbers}
      columns={columns}
      loading={loading}
    />
  );
};

export default PlayerClubTeamShirtNumberHistoryTable;
