"use client";

import ConfederationForm from "@/components/forms/confederations/ConfederationForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  useConfederationForm,
  useConfederationSubmit,
} from "@/hooks/dashboard/confederations";

export default function CreateConfederationPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useConfederationSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["confederation"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["confederation"]["formId"];

  const form = useConfederationForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("create", "confederation")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <ConfederationForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}
