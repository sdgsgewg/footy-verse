"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { RegionLookupResponse } from "@/types/region";
import { useRegionEdit, useRegionSubmit } from "@/hooks/dashboard/regions";
import RegionForm from "@/components/forms/regions/RegionForm";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  regionLookup: RegionLookupResponse;
}

const EditRegionPage = ({ regionLookup }: Props) => {
  const { getTitle } = useCrudPageTitle();

  const { region, isLoading, error, refetch } = useRegionEdit(regionLookup.id);

  const { submit, isSubmitting } = useRegionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["region"]["dashboardRoute"],
  );

  return (
    <PageStateWrapper
      entityKey="region"
      data={region}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyRegion) => (
        <FormPageLayout
          title={getTitle("edit", "region")}
          formSize="large"
          form={
            <RegionForm
              mode="edit"
              region={readyRegion}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: regionLookup.id,
                  payload,
                  onSuccess: () => {
                    navigateBack();
                  },
                })
              }
            />
          }
        />
      )}
    </PageStateWrapper>
  );
};

export default EditRegionPage;
