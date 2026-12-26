"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ConfederationLookupResponse } from "@/types/confederation";
import {
  useConfederationEdit,
  useConfederationSubmit,
} from "@/hooks/dashboard/confederations";
import ConfederationForm from "@/components/forms/confederations/ConfederationForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  confederationLookup: ConfederationLookupResponse;
}

const EditConfederationPage = ({ confederationLookup }: Props) => {
  const { getTitle } = useCrudPageTitle();

  const { confederation, isLoading, error, refetch } = useConfederationEdit(
    confederationLookup.id,
  );

  const { submit, isSubmitting } = useConfederationSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["confederation"]["dashboardRoute"],
  );

  return (
    <PageStateWrapper
      entityKey="confederation"
      data={confederation}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyConfederation) => (
        <FormPageLayout
          title={getTitle("edit", "confederation")}
          formSize="large"
          form={
            <ConfederationForm
              mode="edit"
              confederation={readyConfederation}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: confederationLookup.id,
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

export default EditConfederationPage;
