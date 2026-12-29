"use client";

import { useClubTeamActions } from "@/hooks/dashboard/club-teams";
import { ClubTeamListItem } from "@/types/club-team";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubLookupResponse } from "@/types/club";
import { useClubTeams } from "@/hooks/club-teams";
import { createClubTeamColumns } from "../../club-teams/columns/club-team-columns";
import { useDashboardTranslations } from "@/hooks/translations";
import { DeleteConfirmation } from "@/components/feedback/dialogs";
import { useTranslations } from "next-intl";

interface Props {
  clubLookup: ClubLookupResponse;
  showActions?: boolean;
}

const ClubTeamTable = ({ clubLookup, showActions = false }: Props) => {
  const t = useTranslations();
  const { tTableColumns } = useDashboardTranslations("clubTeam");

  const { clubTeams, isLoading } = useClubTeams({
    clubId: clubLookup.id,
  });

  const { handleView, handleDelete, getDeleteDescription } =
    useClubTeamActions(clubLookup);

  const columns = createClubTeamColumns(t, {
    name: tTableColumns("name"),
    gender: tTableColumns("gender"),
    squadType: tTableColumns("squadType"),
    ageGroup: tTableColumns("ageGroup"),
  });

  return (
    <DeleteConfirmation
      onDelete={handleDelete}
      getDescription={getDeleteDescription}
    >
      {(requestDelete) => (
        <DataTable
          data={clubTeams}
          loading={isLoading}
          columns={columns}
          showActions
          onView={
            showActions
              ? (team: ClubTeamListItem) => handleView(team.id)
              : undefined
          }
          onDelete={showActions ? requestDelete : undefined}
        />
      )}
    </DeleteConfirmation>
  );
};

export default ClubTeamTable;
