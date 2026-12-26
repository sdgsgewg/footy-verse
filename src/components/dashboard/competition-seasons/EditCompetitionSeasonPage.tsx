"use client";

import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { CompetitionLookupResponse } from "@/types/competition";
import { useCompetitionDetail } from "@/hooks/dashboard/competitions";
import { useRouter } from "@/navigation";
import {
  useCompetitionSeasonEdit,
  useCompetitionSeasons,
  useCompetitionSeasonSubmit,
} from "@/hooks/dashboard/competition-seasons";
import { CompetitionSeasonLookupResponse } from "@/types/competition-season";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { CompetitionSeasonHistoryTable } from "@/components/competitions/table";
import CompetitionSeasonForm from "@/components/forms/competition-seasons/CompetitionSeasonForm";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  competitionLookup: CompetitionLookupResponse;
  competitionSeasonLookup: CompetitionSeasonLookupResponse;
}

export default function EditCompetitionSeasonPage({
  competitionLookup,
  competitionSeasonLookup,
}: Props) {
  const router = useRouter();

  const { getTitle } = useCrudPageTitle();

  const {
    competition,
    isLoading: isCompetitionLoading,
    error: isCompetitionError,
    refetch: refetchCompetition,
  } = useCompetitionDetail(competitionLookup.id);

  const {
    competitionSeason,
    isLoading: isCompetitionSeasonLoading,
    error: isCompetitionSeasonError,
    refetch: refetchCompetitionSeason,
  } = useCompetitionSeasonEdit({
    competitionId: competitionLookup.id,
    competitionSeasonId: competitionSeasonLookup.id,
  });

  const { competitionSeasons } = useCompetitionSeasons({
    competitionId: competitionLookup.id,
  });

  const { submit, isSubmitting } =
    useCompetitionSeasonSubmit(competitionLookup);

  return (
    <PageStateWrapper
      entityKey="competition"
      data={competition}
      isLoading={isCompetitionLoading}
      error={isCompetitionError}
      onRetry={refetchCompetition}
    >
      {(readyCompetition) => (
        <PageStateWrapper
          entityKey="competitionSeason"
          data={competitionSeason}
          isLoading={isCompetitionSeasonLoading}
          error={isCompetitionSeasonError}
          onRetry={refetchCompetitionSeason}
        >
          {(readyCompetitionSeason) => (
            <TableFormLayout
              title={getTitle(
                "edit",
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
                  mode="edit"
                  competitionSeason={readyCompetitionSeason}
                  loading={isSubmitting}
                  onSubmit={(payload) =>
                    submit({
                      competitionSeasonId: readyCompetitionSeason.id,
                      payload,
                      onSuccess: () => {
                        router.push(
                          `${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${competitionLookup.slug}`,
                        );
                      },
                    })
                  }
                />
              }
              backHref={`${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${competitionLookup.slug}`}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
