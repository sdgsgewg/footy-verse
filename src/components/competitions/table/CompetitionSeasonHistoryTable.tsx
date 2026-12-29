"use client";

import { DeleteConfirmation } from "@/components/feedback/dialogs";
import { DataTable } from "@/components/shared/tables/DataTable";
import { useCompetitionSeasonActions } from "@/hooks/dashboard/competition-seasons";
import { useDashboardTranslations } from "@/hooks/translations";
import { formatLocaleDate } from "@/lib/utils/date";
import { CompetitionLookupResponse } from "@/types/competition";
import { CompetitionSeasonListItem } from "@/types/competition-season";
import { DataColumn } from "@/types/table";
import { useLocale } from "next-intl";

interface Props {
  competitionLookup: CompetitionLookupResponse;
  competitionSeasons: CompetitionSeasonListItem[];
  loading?: boolean;
  showActions?: boolean;
}

const CompetitionSeasonHistoryTable = ({
  competitionLookup,
  competitionSeasons,
  loading,
  showActions = false,
}: Props) => {
  const { tTableColumns } = useDashboardTranslations("competitionSeason");

  const locale = useLocale();

  const { handleView, handleEdit, handleDelete, getDeleteDescription } =
    useCompetitionSeasonActions(competitionLookup);

  const columns: DataColumn<CompetitionSeasonListItem>[] = [
    {
      key: "label",
      label: tTableColumns("season"),
      className: "min-w-[320px]",
      sortable: true,

      render: (season) => <span>{season.label}</span>,
    },

    {
      key: "startDate",
      label: tTableColumns("startDate"),
      sortable: true,

      render: (season) => formatLocaleDate(season.startDate, locale),
    },

    {
      key: "endDate",
      label: tTableColumns("endDate"),
      sortable: true,

      render: (season) =>
        season.endDate ? formatLocaleDate(season.endDate, locale) : "-",
    },

    {
      key: "status",
      label: tTableColumns("status"),
      sortable: true,

      render: (season) => <span>{season.status}</span>,
    },

    {
      key: "winner",
      label: tTableColumns("winner"),
      sortable: true,

      render: (season) => (
        <span>{season.winner ? season.winner.name : "-"}</span>
      ),
    },
  ];

  return (
    <DeleteConfirmation
      onDelete={handleDelete}
      getDescription={getDeleteDescription}
    >
      {(requestDelete) => (
        <DataTable
          data={competitionSeasons}
          columns={columns}
          loading={loading}
          showActions
          onView={(season) => handleView(season.id)}
          onEdit={
            showActions
              ? (competitionSeason: CompetitionSeasonListItem) =>
                  handleEdit(competitionSeason.id)
              : undefined
          }
          onDelete={showActions ? requestDelete : undefined}
        />
      )}
    </DeleteConfirmation>
  );
};

export default CompetitionSeasonHistoryTable;
