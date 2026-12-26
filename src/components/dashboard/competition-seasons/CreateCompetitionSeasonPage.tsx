"use client";

import { useCompetitionDetail } from "@/hooks/dashboard/competitions";
import { CompetitionLookupResponse } from "@/types/competition";
import { useCompetitionSeasonSubmit } from "@/hooks/dashboard/competition-seasons";
import CompetitionSeasonForm from "@/components/forms/competition-seasons/CompetitionSeasonForm";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCompetitionSeasons } from "@/hooks/dashboard/competition-seasons";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { CompetitionSeasonHistoryTable } from "@/components/competitions/table";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  competitionLookup: CompetitionLookupResponse;
}

export default function CreateCompetitionSeasonPage({
  competitionLookup,
}: Props) {
  const router = useRouter();

  const { getTitle } = useCrudPageTitle();

  const { competition, isLoading, error, refetch } = useCompetitionDetail(
    competitionLookup.id,
  );

  const { competitionSeasons } = useCompetitionSeasons({
    competitionId: competition?.id,
  });

  const { submit, isSubmitting } =
    useCompetitionSeasonSubmit(competitionLookup);

  return (
    <PageStateWrapper
      entityKey="competition"
      data={competition}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyCompetition) => (
        <TableFormLayout
          title={getTitle(
            "create",
            "competitionSeason",
            `${readyCompetition.name}`,
          )}
          columns={1}
          tableTitle="Season History"
          table={
            <CompetitionSeasonHistoryTable
              competitionLookup={competitionLookup}
              competitionSeasons={competitionSeasons}
            />
          }
          form={
            <CompetitionSeasonForm
              mode="create"
              loading={isSubmitting}
              onSubmit={(payload) =>
                submit({
                  payload,
                  onSuccess: () => {
                    router.push(
                      `${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${readyCompetition.slug}`,
                    );
                  },
                })
              }
            />
          }
          backHref={`${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${readyCompetition.slug}`}
        />
      )}
    </PageStateWrapper>
  );
}
