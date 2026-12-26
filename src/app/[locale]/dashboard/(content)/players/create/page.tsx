"use client";

import PlayerForm from "@/components/forms/players/PlayerForm";
import { usePlayerSubmit } from "@/hooks/dashboard/players";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud/useNavigateBackAfterSubmit";
import { ENTITY_CONFIG } from "@/config/entities";

export default function CreatePlayerPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = usePlayerSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["player"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "player")}
      formSize="large"
      form={
        <PlayerForm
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
