"use client";

import ConfederationForm from "@/components/forms/confederations/ConfederationForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useConfederationSubmit } from "@/hooks/dashboard/confederations";

export default function CreateConfederationPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useConfederationSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["confederation"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "confederation")}
      formSize="large"
      form={
        <ConfederationForm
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
