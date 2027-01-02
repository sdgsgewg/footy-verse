"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { RegionEditResponse, RegionLookupResponse } from "@/types/region";
import {
  useRegionEdit,
  useRegionForm,
  useRegionSubmit,
} from "@/hooks/dashboard/regions";
import RegionForm from "@/components/forms/regions/RegionForm";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  regionLookup: RegionLookupResponse;
}

interface ContentProps {
  regionLookup: RegionLookupResponse;
  readyRegion: RegionEditResponse;
}

function EditRegionContent({ regionLookup, readyRegion }: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useRegionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["region"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["region"]["formId"];

  const form = useRegionForm({
    region: readyRegion,
    onSubmit: (payload) =>
      submit({
        id: regionLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "region", readyRegion.name)}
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

const EditRegionPage = ({ regionLookup }: Props) => {
  const { region, isLoading, error, refetch } = useRegionEdit(regionLookup.id);

  return (
    <PageStateWrapper
      entityKey="region"
      data={region}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyRegion) => (
        <EditRegionContent
          regionLookup={regionLookup}
          readyRegion={readyRegion}
        />
      )}
    </PageStateWrapper>
  );
};

export default EditRegionPage;
