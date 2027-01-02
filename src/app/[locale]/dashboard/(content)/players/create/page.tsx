"use client";

import PlayerForm from "@/components/forms/players/PlayerForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud/useNavigateBackAfterSubmit";
import { usePlayerForm, usePlayerSubmit } from "@/hooks/dashboard/players";

export default function CreatePlayerPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = usePlayerSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["player"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["player"]["formId"];

  const form = usePlayerForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("create", "player")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <PlayerForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}
