"use client";

import { useLocale } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import {
  usePlayerClubTeamCareerActions,
  usePlayerClubTeamCareers,
} from "@/hooks/dashboard/player-club-team-careers";
import { PlayerClubTeamCareerListItem } from "@/types/player-club-team-career";
import { DataColumn } from "@/types/table";
import { DataTable } from "../../shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { PlayerLookupResponse } from "@/types/player";
import { useDashboardTranslations } from "@/hooks/translations";
import { DeleteConfirmation } from "@/components/feedback/dialogs";

interface Props {
  playerLookup: PlayerLookupResponse;
  showActions?: boolean;
}

const PlayerClubTeamCareerHistoryTable = ({
  playerLookup,
  showActions = false,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations("playerClubTeamCareer");

  const locale = useLocale();

  const { playerClubTeamCareers, loading } = usePlayerClubTeamCareers({
    playerId: playerLookup.id,
  });

  const { handleEdit, handleDelete, getDeleteDescription } =
    usePlayerClubTeamCareerActions(playerLookup);

  const columns: DataColumn<PlayerClubTeamCareerListItem>[] = [
    {
      key: "name",
      label: tTableColumns("club"),
      className: "min-w-[320px]",

      render: (team) => (
        <ClubImageLabel imageUrl={team.imageUrl} label={team.name} />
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
          data={playerClubTeamCareers}
          loading={loading}
          columns={columns}
          showActions
          onEdit={
            showActions
              ? (pc: PlayerClubTeamCareerListItem) => handleEdit(pc.id)
              : undefined
          }
          onDelete={showActions ? requestDelete : undefined}
        />
      )}
    </DeleteConfirmation>
  );
};

export default PlayerClubTeamCareerHistoryTable;
