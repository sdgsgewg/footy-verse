"use client";

import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import FormContentWrapper from "../base/FormContentWrapper";
import { SelectField, TextField } from "../fields";
import { PositionEditResponse, UpsertPositionInput } from "@/types/position";
import { usePositionForm } from "@/hooks/dashboard/positions";
import { usePositionCategoryOptions } from "@/hooks/dashboard/position-categories";
import { FormMode } from "@/types/form";
import { useCrudFormState } from "@/hooks/crud";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  mode: FormMode;
  position?: PositionEditResponse;

  loading?: boolean;
  disableGuard?: boolean;

  onSubmit: (payload: UpsertPositionInput) => void;
}

const PositionForm = ({
  mode,
  position,
  loading = false,
  disableGuard = false,
  onSubmit,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("position");

  const form = usePositionForm({ position, onSubmit });

  const { isDirty, canSubmit } = useCrudFormState({
    form,
  });

  const { positionCategoryOptions, loading: isPositionCategoryLoading } =
    usePositionCategoryOptions();

  return (
    <FormWrapper isDirty={isDirty} disableGuard={disableGuard}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      >
        <FormHeader loading={loading} mode={mode} canSubmit={canSubmit} />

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
      </form>
    </FormWrapper>
  );
};

export default PositionForm;
