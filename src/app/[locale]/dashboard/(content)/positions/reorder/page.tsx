"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import ReorderPositionsForm from "@/components/forms/positions/ReorderPositionsForm";
import {
  usePositions,
  useReorderPositionsForm,
  useReorderPositionsSubmit,
} from "@/hooks/dashboard/positions";
import { ENTITY_CONFIG } from "@/config/entities";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useSelector } from "@tanstack/react-form";
import { useEffect, useRef } from "react";

export default function ReorderPositionsPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useReorderPositionsSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["position"]["dashboardRoute"],
  );

  const formId = "reorder-positions-form";

  const { form, isOrderChanged, initializePositionIds } =
    useReorderPositionsForm({
      onSubmit: (payload) =>
        submit({
          payload,
          onSuccess: navigateBack,
        }),
    });

  const positionCategoryId = useSelector(
    form.store,
    (state) => state.values.position_category_id,
  );

  const { positions, loading: isPositionsLoading } = usePositions({
    categoryId: positionCategoryId,
  });

  const initializedCategoryRef = useRef<string | null>(null);

  /*
   * Initialize the ordering when positions are loaded.
   *
   * This happens when the category changes or
   * when positions are fetched for the first time.
   */
  useEffect(() => {
    if (!positionCategoryId || isPositionsLoading) {
      return;
    }

    if (initializedCategoryRef.current === positionCategoryId) {
      return;
    }

    const positionIds = [...positions]
      .sort((a, b) => a.display_order - b.display_order)
      .map((position) => position.id);

    initializePositionIds(positionIds);

    initializedCategoryRef.current = positionCategoryId;
  }, [
    positionCategoryId,
    positions,
    isPositionsLoading,
    initializePositionIds,
  ]);

  const { isDirty, canSubmit: formCanSubmit } = useCrudFormState({ form });

  const fieldDisabled =
    !positionCategoryId || isPositionsLoading || isSubmitting;

  return (
    <FormPageLayout
      title={getTitle("reorder", "position")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !formCanSubmit || !isOrderChanged}
      form={
        <ReorderPositionsForm
          form={form}
          formId={formId}
          loading={isSubmitting}
          isDirty={isDirty}
          disableGuard={disableGuard}
          fieldDisabled={fieldDisabled}
        />
      }
    />
  );
}
