"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  ConfederationEditResponse,
  ConfederationLookupResponse,
} from "@/types/confederation";
import {
  useConfederationEdit,
  useConfederationForm,
  useConfederationSubmit,
} from "@/hooks/dashboard/confederations";
import ConfederationForm from "@/components/forms/confederations/ConfederationForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  confederationLookup: ConfederationLookupResponse;
}

interface ContentProps {
  confederationLookup: ConfederationLookupResponse;
  readyConfederation: ConfederationEditResponse;
}

function EditConfederationContent({
  confederationLookup,
  readyConfederation,
}: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useConfederationSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["confederation"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["confederation"]["formId"];

  const form = useConfederationForm({
    confederation: readyConfederation,
    onSubmit: (payload) =>
      submit({
        id: confederationLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "confederation", readyConfederation.shortName)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <ConfederationForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

const EditConfederationPage = ({ confederationLookup }: Props) => {
  const { confederation, isLoading, error, refetch } = useConfederationEdit(
    confederationLookup.id,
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
        <EditConfederationContent
          confederationLookup={confederationLookup}
          readyConfederation={readyConfederation}
        />
      )}
    </PageStateWrapper>
  );
};

export default EditConfederationPage;
