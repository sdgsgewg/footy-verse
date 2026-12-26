"use client";

import RegionForm from "@/components/forms/regions/RegionForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useRegionSubmit } from "@/hooks/dashboard/regions";

export default function CreateRegionPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useRegionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["region"]["dashboardRoute"],
  );

  return (
    <FormPageLayout
      title={getTitle("create", "region")}
      formSize="large"
      form={
        <RegionForm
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
