"use client";

import NationalityForm from "@/components/forms/nationalities/NationalityForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNationalitySubmit } from "@/hooks/dashboard/nationalities";

export default function CreateNationalityPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useNationalitySubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["nationality"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "nationality")}
      formSize="large"
      form={
        <NationalityForm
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
