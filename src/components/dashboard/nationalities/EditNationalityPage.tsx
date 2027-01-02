"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import {
  NationalityEditResponse,
  NationalityLookupResponse,
} from "@/types/nationality";
import {
  useNationalityEdit,
  useNationalityForm,
  useNationalitySubmit,
} from "@/hooks/dashboard/nationalities";
import NationalityForm from "@/components/forms/nationalities/NationalityForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

interface ContentProps {
  nationalityLookup: NationalityLookupResponse;
  readyNationality: NationalityEditResponse;
}

function EditNationalityContent({
  nationalityLookup,
  readyNationality,
}: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useNationalitySubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["nationality"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["nationality"]["formId"];

  const form = useNationalityForm({
    nationality: readyNationality,
    onSubmit: (payload) =>
      submit({
        id: nationalityLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "nationality", readyNationality.name)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <NationalityForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

const EditNationalityPage = ({ nationalityLookup }: Props) => {
  const { nationality, isLoading, error, refetch } = useNationalityEdit(
    nationalityLookup.id,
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
        <EditNationalityContent
          nationalityLookup={nationalityLookup}
          readyNationality={readyNationality}
        />
      )}
    </PageStateWrapper>
  );
};

export default EditNationalityPage;
