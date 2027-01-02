"use client";

import { PositionForm as PositionFormApi } from "@/hooks/dashboard/positions";
import FormContentWrapper from "../base/FormContentWrapper";
import { SelectField, TextField } from "../fields";
import { usePositionCategoryOptions } from "@/hooks/dashboard/position-categories";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { BaseForm } from "../base";

interface Props {
  form: PositionFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const PositionForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("position");

  const { positionCategoryOptions, loading: isPositionCategoryLoading } =
    usePositionCategoryOptions();

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-5">
        {/* Name */}
        <form.Field name="name">
          {(field) => (
            <TextField
              field={field}
              label={tCommonLabels("name")}
              placeholder={tCommonPlaceholders("name")}
              required
            />
          )}
        </form.Field>

        {/* Category */}
        <form.Field name="position_category_id">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("category")}
              placeholder={tPlaceholders("category")}
              loading={isPositionCategoryLoading}
              options={positionCategoryOptions}
              required
            />
          )}
        </form.Field>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default PositionForm;
