"use client";

import { RegionForm as RegionFormApi } from "@/hooks/dashboard/regions";
import { useTranslations } from "next-intl";
import { ImageField, SelectField, TextField } from "../fields";
import { useRegionOptions } from "@/hooks/dashboard/regions";
import { getRegionTypeOptions } from "@/lib/regions/options";
import { BaseForm, SideBySideFormContentWrapper } from "../base";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  form: RegionFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const RegionForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("region");

  const tRegionType = useTranslations(
    "dashboard.regions.form.options.regionType",
  );

  const { regionOptions, loading: isRegionLoading } = useRegionOptions();

  const regionTypeOptions = getRegionTypeOptions(tRegionType);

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

        {/* Region Type */}
        <form.Field name="region_type">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("regionType")}
              placeholder={tPlaceholders("regionType")}
              options={regionTypeOptions}
              required
            />
          )}
        </form.Field>

        {/* Parent Region */}
        <form.Field name="parent_region_id">
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("parentRegion")}
              placeholder={tPlaceholders("parentRegion")}
              loading={isRegionLoading}
              options={regionOptions}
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

export default RegionForm;
