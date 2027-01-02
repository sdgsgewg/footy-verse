"use client";

import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  CompetitionDetailResponse,
  CompetitionLookupResponse,
} from "@/types/competition";
import { useCompetitionDetail } from "@/hooks/dashboard/competitions";
import {
  useCompetitionSeasonEdit,
  useCompetitionSeasonForm,
  useCompetitionSeasonSubmit,
} from "@/hooks/dashboard/competition-seasons";
import {
  CompetitionSeasonEditResponse,
  CompetitionSeasonLookupResponse,
} from "@/types/competition-season";
import { CompetitionSeasonHistoryTable } from "@/components/competitions/table";
import CompetitionSeasonForm from "@/components/forms/competition-seasons/CompetitionSeasonForm";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  competitionLookup: CompetitionLookupResponse;
  competitionSeasonLookup: CompetitionSeasonLookupResponse;
}

interface ContentProps {
  competitionLookup: CompetitionLookupResponse;
  readyCompetition: CompetitionDetailResponse;
  readyCompetitionSeason: CompetitionSeasonEditResponse;
}

function EditCompetitionSeasonContent({
  competitionLookup,
  readyCompetition,
  readyCompetitionSeason,
}: ContentProps) {
  const { tTable } = useDashboardTranslations("competitionSeason");

  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } =
    useCompetitionSeasonSubmit(competitionLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${competitionLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["competitionSeason"]["formId"];

  const form = useCompetitionSeasonForm({
    competitionSeason: readyCompetitionSeason,
    onSubmit: (payload) =>
      submit({
        competitionSeasonId: readyCompetitionSeason.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "competitionSeason", readyCompetition.name)}
      columns={1}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      tableTitle={tTable("title")}
      table={
        <CompetitionSeasonHistoryTable competitionLookup={competitionLookup} />
      }
      form={
        <CompetitionSeasonForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
      backHref={`${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${competitionLookup.slug}`}
    />
  );
}

export default function EditCompetitionSeasonPage({
  competitionLookup,
  competitionSeasonLookup,
}: Props) {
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
            <EditCompetitionSeasonContent
              competitionLookup={competitionLookup}
              readyCompetition={readyCompetition}
              readyCompetitionSeason={readyCompetitionSeason}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
