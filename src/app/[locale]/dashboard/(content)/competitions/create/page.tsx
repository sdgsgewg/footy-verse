"use client";

import CompetitionForm from "@/components/forms/competitions/CompetitionForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  useCompetitionForm,
  useCompetitionSubmit,
} from "@/hooks/dashboard/competitions";

export default function CreateCompetitionPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useCompetitionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["competition"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["competition"]["formId"];

  const form = useCompetitionForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("create", "competition")}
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
