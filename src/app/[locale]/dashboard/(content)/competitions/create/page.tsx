"use client";

import CompetitionForm from "@/components/forms/competitions/CompetitionForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useCompetitionSubmit } from "@/hooks/dashboard/competitions";

export default function CreateCompetitionPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useCompetitionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["competition"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "competition")}
      formSize="large"
      form={
        <CompetitionForm
          mode="create"
          loading={isSubmitting}
          disableGuard={disableGuard}
          onSubmit={(payload) =>
            submit({
              payload,
              onSuccess: navigateBack,
            })
          }
        />
      }
    />
  );
}
