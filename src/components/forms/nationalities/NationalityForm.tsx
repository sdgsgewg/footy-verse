"use client";

import { NationalityForm as NationalityFormApi } from "@/hooks/dashboard/nationalities";

import { useConfederationOptions } from "@/hooks/confederations/useConfederationOptions";

import { ImageField, SelectField, TextField } from "../fields";

import { BaseForm, SideBySideFormContentWrapper } from "../base";
import { useSubregionOptions } from "@/hooks/dashboard/regions";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  form: NationalityFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const NationalityForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("nationality");

  const { confederationOptions, loading: isConfederationLoading } =
    useConfederationOptions();

  const { subregionOptions, loading: isSubregionOptionsLoading } =
    useSubregionOptions();

  const LeftSideContent = () => {
    return (
      <>
        {/* Image */}
        <form.Field name="image">
          {(field) => (
            <ImageField
              field={field}
              label={tCommonLabels("image")}
              existingImageUrl={form.state.values.imageUrl}
            />
          )}
        </form.Field>
      </>
    );
  };

  const RightSideContent = () => {
    return (
      <>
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

        {/* Fifa Code */}
        <form.Field name="fifa_code">
          {(field) => (
            <TextField
              field={field}
              label={tLabels("fifaCode")}
              placeholder={tPlaceholders("fifaCode") || ""}
              required
            />
          )}
        </form.Field>

        {/* Confederation */}
        <form.Field name="confederation_id">
          {(field) => (
            <SelectField
              field={field}
              label={tCommonLabels("confederation")}
              placeholder={tCommonPlaceholders("confederation")}
              loading={isConfederationLoading}
              options={confederationOptions}
              required
            />
          )}
        </form.Field>

        {/* Subregion */}
        <form.Field name="subregion_id">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("subregion")}
              placeholder={tPlaceholders("subregion")}
              loading={isSubregionOptionsLoading}
              options={subregionOptions}
            />
          )}
        </form.Field>
      </>
    );
  };

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <SideBySideFormContentWrapper
        left={LeftSideContent()}
        right={RightSideContent()}
      />
    </BaseForm>
  );
};

export default NationalityForm;
