"use client";

import { BaseForm, FormContentWrapper } from "../base";

import { OrderedField } from "../fields";

import {
  usePositionCategories,
  ReorderPositionCategoriesForm as ReorderPositionCategoriesFormApi,
} from "@/hooks/dashboard/position-categories";

import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  form: ReorderPositionCategoriesFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
  fieldDisabled?: boolean;
}

const ReorderPositionCategoriesForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
  fieldDisabled = false,
}: Props) => {
  const { tForm } = useDashboardTranslations("positionCategory");

  const { positionCategories, loading: positionCategoriesLoading } =
    usePositionCategories();

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-5">
        <form.Field name="position_category_ids">
          {(field) => (
            <OrderedField
              field={field}
              label={tForm("labels.categories")}
              items={positionCategories}
              getId={(item) => item.id}
              getLabel={(item) => item.name}
              instruction={tForm("instructions.reorderPositionCategories")}
              isLoading={positionCategoriesLoading}
              disabled={fieldDisabled}
              required
            />
          )}
        </form.Field>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default ReorderPositionCategoriesForm;
