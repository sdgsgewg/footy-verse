"use client";

import ClubForm from "@/components/forms/clubs/ClubForm";
import {
  useClubEdit,
  useClubForm,
  useClubSubmit,
} from "@/hooks/dashboard/clubs";
import { ClubEditResponse, ClubLookupResponse } from "@/types/club";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  clubLookup: ClubLookupResponse;
}

interface ContentProps {
  clubLookup: ClubLookupResponse;
  readyClub: ClubEditResponse;
}

function EditClubContent({ clubLookup, readyClub }: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useClubSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["club"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["club"]["formId"];

  const form = useClubForm({
    club: readyClub,
    onSubmit: (payload) =>
      submit({
        id: clubLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "club", readyClub.shortName)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <ClubForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

const EditClubPage = ({ clubLookup }: Props) => {
  const { club, isLoading, error, refetch } = useClubEdit(clubLookup.id);

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyClub) => (
        <EditClubContent clubLookup={clubLookup} readyClub={readyClub} />
      )}
    </PageStateWrapper>
  );
};

export default EditClubPage;
