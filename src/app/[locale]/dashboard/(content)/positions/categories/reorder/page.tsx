"use client";

import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import {
  usePositionCategories,
  useReorderPositionCategoriesForm,
  useReorderPositionCategoriesSubmit,
} from "@/hooks/dashboard/position-categories";
import ReorderPositionCategoriesForm from "@/components/forms/position-categories/ReorderPositionCategoriesForm";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { ENTITY_CONFIG } from "@/config/entities";
import { useEffect, useRef } from "react";

export default function ReorderPositionCategoriesPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useReorderPositionCategoriesSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["positionCategory"]["dashboardRoute"],
  );

  const formId = "reorder-position-categories-form";

  const form = useReorderPositionCategoriesForm({
    onSubmit: (payload) => submit({ payload, onSuccess: navigateBack }),
  });

  const { positionCategories, loading: positionCategoriesLoading } =
    usePositionCategories();

  const initializedRef = useRef(false);

  useEffect(() => {
    if (
      positionCategoriesLoading ||
      positionCategories.length === 0 ||
      initializedRef.current
    ) {
      return;
    }

    const categoryIds = [...positionCategories]
      .sort((a, b) => a.display_order - b.display_order)
      .map((category) => category.id);

    form.setFieldValue("position_category_ids", categoryIds);

    initializedRef.current = true;
  }, [positionCategories, positionCategoriesLoading, form]);

  const { isDirty, canSubmit } = useCrudFormState({ form });

  const fieldDisabled = positionCategoriesLoading || isSubmitting;

  return (
    <FormPageLayout
      title={getTitle("reorder", "positionCategory")}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <ReorderPositionCategoriesForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
          fieldDisabled={fieldDisabled}
        />
      }
    />
  );
}
