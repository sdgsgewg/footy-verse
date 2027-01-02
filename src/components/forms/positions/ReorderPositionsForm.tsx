"use client";

import { BaseForm, FormContentWrapper } from "../base";
import { OrderedField, SelectField } from "../fields";

import {
  ReorderPositionsForm as ReorderPositionsFormApi,
  usePositions,
} from "@/hooks/dashboard/positions";

import { usePositionCategoryOptions } from "@/hooks/dashboard/position-categories";

import { useSelector } from "@tanstack/react-form";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  form: ReorderPositionsFormApi["form"];
  formId: string;
  loading?: boolean;
  isDirty?: boolean;
  disableGuard?: boolean;
  fieldDisabled?: boolean;
}

const ReorderPositionsForm = ({
  form,
  formId,
  loading = false,
  isDirty = false,
  disableGuard = false,
  fieldDisabled = false,
}: Props) => {
  const { tForm, tLabels, tPlaceholders } =
    useDashboardTranslations("position");

  const { positionCategoryOptions, loading: isPositioncategoriesLoading } =
    usePositionCategoryOptions();

  const positionCategoryId = useSelector(
    form.store,
    (state) => state.values.position_category_id,
  );

  const { positions, loading: isPositionsLoading } = usePositions({
    categoryId: positionCategoryId,
  });

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-5">
        {/* Position Category */}
        <form.Field name="position_category_id">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("category")}
              placeholder={tPlaceholders("category")}
              loading={isPositioncategoriesLoading}
              disabled={loading}
              options={positionCategoryOptions}
              required
            />
          )}
        </form.Field>

        {/* Positions */}
        <form.Field name="position_ids">
          {(field) => (
            <OrderedField
              field={field}
              label={tLabels("positions")}
              items={positions}
              getId={(item) => item.id}
              getLabel={(item) => item.name}
              instruction={
                positionCategoryId
                  ? tForm("instructions.reorderPositions")
                  : tForm("instructions.selectCategoryFirst")
              }
              isLoading={isPositionsLoading}
              disabled={fieldDisabled}
              required
            />
          )}
        </form.Field>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default ReorderPositionsForm;
