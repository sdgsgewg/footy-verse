"use client";

import PositionForm from "@/components/forms/positions/PositionForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { usePositionSubmit } from "@/hooks/dashboard/positions";

export default function CreatePositionPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = usePositionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["position"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "position")}
      formSize="small"
      form={
        <PositionForm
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
