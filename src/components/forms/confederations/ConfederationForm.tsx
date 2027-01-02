"use client";

import { ConfederationForm as ConfederationFormApi } from "@/hooks/dashboard/confederations";

import { DateField, ImageField, SelectField, TextField } from "../fields";
import { useRegionOptions } from "@/hooks/dashboard/regions";
import { BaseForm, SideBySideFormContentWrapper } from "../base";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  form: ConfederationFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const ConfederationForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("confederation");

  const { regionOptions, loading: isRegionLoading } = useRegionOptions();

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

        {/* Short Name */}
        <form.Field name="short_name">
          {(field) => (
            <TextField
              field={field}
              label={tCommonLabels("shortName")}
              placeholder={tCommonPlaceholders("shortName")}
              required
            />
          )}
        </form.Field>

        {/* Region */}
        <form.Field name="region_id">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("region")}
              placeholder={tPlaceholders("region")}
              loading={isRegionLoading}
              options={regionOptions}
              required
            />
          )}
        </form.Field>

        {/* Founded Date */}
        <form.Field name="founded">
          {(field) => (
            <DateField
              field={field}
              label={tLabels("founded")}
              placeholder={tPlaceholders("founded") || ""}
            />
          )}
        </form.Field>

        {/* Headquarters */}
        <form.Field name="headquarters">
          {(field) => (
            <TextField
              field={field}
              label={tLabels("headquarters")}
              placeholder={tPlaceholders("headquarters") || ""}
            />
          )}
        </form.Field>

        {/* Website */}
        <form.Field name="website">
          {(field) => (
            <TextField
              field={field}
              label={tLabels("website")}
              placeholder={tPlaceholders("website") || ""}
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

export default ConfederationForm;
