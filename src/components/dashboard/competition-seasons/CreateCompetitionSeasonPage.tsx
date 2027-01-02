"use client";

import { useCompetitionDetail } from "@/hooks/dashboard/competitions";
import { CompetitionLookupResponse } from "@/types/competition";
import {
  useCompetitionSeasonForm,
  useCompetitionSeasonSubmit,
} from "@/hooks/dashboard/competition-seasons";
import CompetitionSeasonForm from "@/components/forms/competition-seasons/CompetitionSeasonForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { CompetitionSeasonHistoryTable } from "@/components/competitions/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  competitionLookup: CompetitionLookupResponse;
}

export default function CreateCompetitionSeasonPage({
  competitionLookup,
}: Props) {
  const { tTable } = useDashboardTranslations("competitionSeason");

  const { getTitle } = useCrudPageTitle();

  const { competition, isLoading, error, refetch } = useCompetitionDetail(
    competitionLookup.id,
  );

  const { submit, isSubmitting } =
    useCompetitionSeasonSubmit(competitionLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${competitionLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["competitionSeason"]["formId"];

  const form = useCompetitionSeasonForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <PageStateWrapper
      entityKey="competition"
      data={competition}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyCompetition) => (
        <FormPageLayout
          title={getTitle(
            "create",
            "competitionSeason",
            `${readyCompetition.name}`,
          )}
          columns={1}
          tableTitle={tTable("title")}
          table={
            <CompetitionSeasonHistoryTable
              competitionLookup={competitionLookup}
            />
          }
          form={
            <CompetitionSeasonForm
              form={form}
              formId={formId}
              isDirty={isDirty}
              disableGuard={disableGuard}
            />
          }
          backHref={`${ENTITY_CONFIG["competition"]["dashboardRoute"]}/${readyCompetition.slug}`}
          showSubmitButton
          formId={formId}
          loading={isSubmitting}
          submitDisabled={isSubmitting || !canSubmit}
        />
      )}
    </PageStateWrapper>
  );
}
