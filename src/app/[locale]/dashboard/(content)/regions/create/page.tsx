"use client";

import RegionForm from "@/components/forms/regions/RegionForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useRegionForm, useRegionSubmit } from "@/hooks/dashboard/regions";

export default function CreateRegionPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useRegionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["region"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["region"]["formId"];

  const form = useRegionForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("create", "region")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <RegionForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}
