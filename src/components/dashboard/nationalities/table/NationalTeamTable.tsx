"use client";

import { useTranslations } from "next-intl";
import { NationalTeamListItem } from "@/types/national-team";
import { useNationalTeamActions } from "@/hooks/dashboard/national-teams";
import { DataTable } from "../../../shared/tables/DataTable";
import { NationalityLookupResponse } from "@/types/nationality";
import { useDashboardTranslations } from "@/hooks/translations";
import { useNationalTeams } from "@/hooks/national-teams";
import { createNationalTeamColumns } from "../../national-teams/columns/national-team-columns";

interface Props {
  nationalityLookup: NationalityLookupResponse;
  showActions?: boolean;
}

const NationalTeamTable = ({
  nationalityLookup,
  showActions = false,
}: Props) => {
  const t = useTranslations();
  const { tTableColumns } = useDashboardTranslations("nationalTeam");

  const { nationalTeams, isLoading } = useNationalTeams({
    nationId: nationalityLookup.id,
  });

  const { handleView, handleDelete } =
    useNationalTeamActions(nationalityLookup);

  const columns = createNationalTeamColumns(t, {
    name: tTableColumns("name"),
    gender: tTableColumns("gender"),
    ageGroup: tTableColumns("ageGroup"),
    teamType: tTableColumns("teamType"),
  });

  return (
    <DataTable
      data={nationalTeams}
      loading={isLoading}
      columns={columns}
      showActions
      onView={
        showActions
          ? (team: NationalTeamListItem) => handleView(team.id)
          : undefined
      }
      onDelete={showActions ? handleDelete : undefined}
    />
  );
};

export default NationalTeamTable;
