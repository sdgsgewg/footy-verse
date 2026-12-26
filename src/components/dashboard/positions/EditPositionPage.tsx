"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { PositionLookupResponse } from "@/types/position";
import {
  usePositionEdit,
  usePositionSubmit,
} from "@/hooks/dashboard/positions";
import PositionForm from "@/components/forms/positions/PositionForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";

interface Props {
  positionLookup: PositionLookupResponse;
}

const EditPositionPage = ({ positionLookup }: Props) => {
  const { getTitle } = useCrudPageTitle();

  const { position, isLoading, error, refetch } = usePositionEdit(
    positionLookup.id,
  );

  const { submit, isSubmitting } = usePositionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["position"]["dashboardRoute"],
  );

  return (
    <PageStateWrapper
      entityKey="position"
      data={position}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyPosition) => (
        <FormPageLayout
          title={getTitle("edit", "position")}
          formSize="small"
          form={
            <PositionForm
              mode="edit"
              position={readyPosition}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: positionLookup.id,
                  payload,
                  onSuccess: navigateBack,
                })
              }
            />
          }
        />
      )}
    </PageStateWrapper>
  );
};

export default EditPositionPage;
