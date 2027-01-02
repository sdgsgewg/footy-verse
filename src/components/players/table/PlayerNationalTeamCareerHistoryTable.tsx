"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { PlayerNationalTeamCareerListItem } from "@/types/player-national-team-career";
import { DataColumn } from "@/types/table";
import { usePlayerNationalTeamCareerActions } from "@/hooks/dashboard/player-national-team-careers/usePlayerNationalTeamCareerActions";
import { DataTable } from "@/components/shared/tables/DataTable";
import { NationalityImageLabel } from "@/components/shared/tables/cells";
import { PlayerLookupResponse } from "@/types/player";
import { useDashboardTranslations } from "@/hooks/translations";
import { DeleteConfirmation } from "@/components/feedback/dialogs";
import { usePlayerNationalTeamCareers } from "@/hooks/dashboard/player-national-team-careers";

interface Props {
  playerLookup: PlayerLookupResponse;
  showActions?: boolean;
}

const PlayerNationalTeamCareerHistoryTable = ({
  playerLookup,
  showActions = false,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations(
    "playerNationalTeamCareer",
  );

  const locale = useLocale();

  const { playerNationalTeamCareers, loading } = usePlayerNationalTeamCareers({
    playerId: playerLookup.id,
  });

  const { handleEdit, handleDelete, getDeleteDescription } =
    usePlayerNationalTeamCareerActions(playerLookup);

  const columns: DataColumn<PlayerNationalTeamCareerListItem>[] = [
    {
      key: "name",
      label: tTableColumns("nationalTeam"),
      className: "min-w-[320px]",

      render: (team) => (
        <NationalityImageLabel imageUrl={team.imageUrl} label={team.name} />
      ),
    },

    {
      key: "joinedAt",
      label: tTableColumns("joinedAt"),

      render: (team) =>
        team.joinedAt ? formatLocaleDate(team.joinedAt, locale) : "-",
    },

    {
      key: "leftAt",
      label: tTableColumns("leftAt"),

      render: (team) =>
        team.leftAt ? formatLocaleDate(team.leftAt, locale) : "-",
    },
  ];

  return (
    <DeleteConfirmation
      onDelete={handleDelete}
      getDescription={getDeleteDescription}
    >
      {(requestDelete) => (
        <DataTable
          data={playerNationalTeamCareers}
          columns={columns}
          loading={loading}
          showActions
          onEdit={
            showActions
              ? (pnt: PlayerNationalTeamCareerListItem) => handleEdit(pnt.id)
              : undefined
          }
          onDelete={showActions ? requestDelete : undefined}
        />
      )}
    </DeleteConfirmation>
  );
};

export default PlayerNationalTeamCareerHistoryTable;
