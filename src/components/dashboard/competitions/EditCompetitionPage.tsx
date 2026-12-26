"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { CompetitionLookupResponse } from "@/types/competition";
import {
  useCompetitionEdit,
  useCompetitionSubmit,
} from "@/hooks/dashboard/competitions";
import CompetitionForm from "@/components/forms/competitions/CompetitionForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  competitionLookup: CompetitionLookupResponse;
}

export default function EditCompetitionPage({ competitionLookup }: Props) {
  const { getTitle } = useCrudPageTitle();

  const { competition, isLoading, error, refetch } = useCompetitionEdit(
    competitionLookup.id,
  );

  const { submit, isSubmitting } = useCompetitionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["competition"]["dashboardRoute"],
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
        <FormPageLayout
          title={getTitle("edit", "competition")}
          formSize="large"
          form={
            <CompetitionForm
              mode="edit"
              competition={readyCompetition}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: competitionLookup.id,
                  payload,
                  onSuccess: () => {
                    navigateBack();
                  },
                })
              }
            />
          }
        />
      )}
    </PageStateWrapper>
  );
}
