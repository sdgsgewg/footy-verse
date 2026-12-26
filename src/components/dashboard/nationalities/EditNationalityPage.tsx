"use client";

import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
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

  // Initial request is still loading and no cached nationality data is available yet.
  if (!nationality && isLoading) {
    return <EntityLoading entity="nationality" />;
  }

  // Initial request failed before any nationality data could be loaded.
  if (!nationality && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  // Fallback: no nationality data is available even though loading has finished.
  if (!nationality) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <FormPageLayout
      title={getTitle("edit", "nationality")}
      formSize="large"
      form={
        <NationalityForm
          mode="edit"
          nationality={nationality}
          loading={isSubmitting}
          disableGuard={disableGuard}
          onSubmit={(payload) =>
            submit({
              id: nationality.id,
              payload,
              onSuccess: () => {
                navigateBack();
              },
            })
          }
        />
      }
    />
  );
};

export default EditNationalityPage;
