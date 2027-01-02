"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  CompetitionEditResponse,
  CompetitionLookupResponse,
} from "@/types/competition";
import {
  useCompetitionEdit,
  useCompetitionForm,
  useCompetitionSubmit,
} from "@/hooks/dashboard/competitions";
import CompetitionForm from "@/components/forms/competitions/CompetitionForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  competitionLookup: CompetitionLookupResponse;
}

interface ContentProps {
  competitionLookup: CompetitionLookupResponse;
  readyCompetition: CompetitionEditResponse;
}

function EditCompetitionContent({
  competitionLookup,
  readyCompetition,
}: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useCompetitionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["competition"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["competition"]["formId"];

  const form = useCompetitionForm({
    competition: readyCompetition,
    onSubmit: (payload) =>
      submit({
        id: competitionLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "competition", readyCompetition.shortName)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <CompetitionForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

export default function EditCompetitionPage({ competitionLookup }: Props) {
  const { competition, isLoading, error, refetch } = useCompetitionEdit(
    competitionLookup.id,
  );

  return (
    <PageStateWrapper
      entityKey="competition"
      data={competition}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyCompetition) => (
        <EditCompetitionContent
          competitionLookup={competitionLookup}
          readyCompetition={readyCompetition}
        />
      )}
    </PageStateWrapper>
  );
}
