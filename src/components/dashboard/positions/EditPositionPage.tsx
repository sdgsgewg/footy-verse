"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { PositionEditResponse, PositionLookupResponse } from "@/types/position";
import {
  usePositionEdit,
  usePositionForm,
  usePositionSubmit,
} from "@/hooks/dashboard/positions";
import PositionForm from "@/components/forms/positions/PositionForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";

interface Props {
  positionLookup: PositionLookupResponse;
}

interface ContentProps {
  positionLookup: PositionLookupResponse;
  readyPosition: PositionEditResponse;
}

function EditPositionContent({ positionLookup, readyPosition }: ContentProps) {
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = usePositionSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["position"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["position"]["formId"];

  const form = usePositionForm({
    position: readyPosition,
    onSubmit: (payload) =>
      submit({
        id: positionLookup.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "position", readyPosition.name)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <PositionForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

const EditPositionPage = ({ positionLookup }: Props) => {
  const { position, isLoading, error, refetch } = usePositionEdit(
    positionLookup.id,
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
        <EditPositionContent
          positionLookup={positionLookup}
          readyPosition={readyPosition}
        />
      )}
    </PageStateWrapper>
  );
};

export default EditPositionPage;
