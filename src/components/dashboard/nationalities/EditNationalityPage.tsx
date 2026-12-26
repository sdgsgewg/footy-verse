"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { NationalityLookupResponse } from "@/types/nationality";
import {
  useNationalityEdit,
  useNationalitySubmit,
} from "@/hooks/dashboard/nationalities";
import NationalityForm from "@/components/forms/nationalities/NationalityForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

const EditNationalityPage = ({ nationalityLookup }: Props) => {
  const { getTitle } = useCrudPageTitle();

  const { nationality, isLoading, error, refetch } = useNationalityEdit(
    nationalityLookup.id,
  );

  const { submit, isSubmitting } = useNationalitySubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["nationality"]["dashboardRoute"],
  );

  return (
    <PageStateWrapper
      entityKey="nationality"
      data={nationality}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyNationality) => (
        <FormPageLayout
          title={getTitle("edit", "nationality")}
          formSize="large"
          form={
            <NationalityForm
              mode="edit"
              nationality={readyNationality}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: readyNationality.id,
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

export default EditNationalityPage;
