"use client";

import { ClubForm as ClubFormApi } from "@/hooks/dashboard/clubs";
import { useNationalityOptions } from "@/hooks/nationalities";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { ComboboxField, ImageField, TextField } from "../fields";
import { BaseForm, SideBySideFormContentWrapper } from "../base";

interface Props {
  form: ClubFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const ClubForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("club");

  const { nationalityOptions, loading: isNationalityLoading } =
    useNationalityOptions();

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
              imageClassName="object-contain"
            />
          )}
        </form.Field>
      </>
    );
  };

  const RightSideContent = () => {
    return (
      <>
        {/* Full Name */}
        <form.Field name="full_name">
          {(field) => (
            <TextField
              field={field}
              label={tCommonLabels("fullName")}
              placeholder={tCommonPlaceholders("fullName")}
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

        {/* Nation */}
        <form.Field name="nation_id">
          {(field) => (
            <ComboboxField
              field={field}
              entityKey="nationality"
              label={tLabels("nation")}
              options={nationalityOptions}
              placeholder={tPlaceholders("nation")}
              loading={isNationalityLoading}
              required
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

export default ClubForm;
