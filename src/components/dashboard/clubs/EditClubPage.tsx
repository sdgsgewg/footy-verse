"use client";

import ClubForm from "@/components/forms/clubs/ClubForm";
import { useClubEdit, useClubSubmit } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  clubLookup: ClubLookupResponse;
}

const EditClubPage = ({ clubLookup }: Props) => {
  const { getTitle } = useCrudPageTitle();

  const { club, isLoading, error, refetch } = useClubEdit(clubLookup.id);

  const { submit, isSubmitting } = useClubSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["club"]["dashboardRoute"],
  );

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyClub) => (
        <FormPageLayout
          title={getTitle("edit", "club")}
          formSize="large"
          form={
            <ClubForm
              mode="edit"
              club={readyClub}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  id: readyClub.id,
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

export default EditClubPage;
