"use client";

import { useClubTeamActions } from "@/hooks/dashboard/club-teams";
import { ClubTeamListItem } from "@/types/club-team";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubLookupResponse } from "@/types/club";
import { useClubTeams } from "@/hooks/club-teams";
import { createClubTeamColumns } from "../../club-teams/columns/club-team-columns";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  clubLookup: ClubLookupResponse;
  showActions?: boolean;
}

const ClubTeamTable = ({ clubLookup, showActions = false }: Props) => {
  const { t } = useCommonTranslations();
  const { tTableColumns } = useDashboardTranslations("clubTeam");

  const { clubTeams, isLoading } = useClubTeams({
    clubId: clubLookup.id,
  });

  const { handleView, handleDelete } = useClubTeamActions(clubLookup);

  const columns = createClubTeamColumns(t, {
    name: tTableColumns("name"),
    gender: tTableColumns("gender"),
    squadType: tTableColumns("squadType"),
    ageGroup: tTableColumns("ageGroup"),
  });

  return (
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
      onDelete={showActions ? handleDelete : undefined}
    />
  );
};

export default ClubTeamTable;
