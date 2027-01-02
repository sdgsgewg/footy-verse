"use client";

import NationalityForm from "@/components/forms/nationalities/NationalityForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  useNationalityForm,
  useNationalitySubmit,
} from "@/hooks/dashboard/nationalities";

export default function CreateNationalityPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useNationalitySubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["nationality"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["nationality"]["formId"];

  const form = useNationalityForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("create", "nationality")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <NationalityForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}
