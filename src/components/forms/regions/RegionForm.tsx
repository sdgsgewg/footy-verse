"use client";

import { useTranslations } from "next-intl";
import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import { ImageField, SelectField, TextField } from "../fields";
import { RegionEditResponse } from "@/types/region";
import { useRegionForm, useRegionOptions } from "@/hooks/dashboard/regions";
import { getRegionTypeOptions } from "@/lib/regions/options";
import { FormMode } from "@/types/form";
import { SideBySideFormContentWrapper } from "../base";
import { useCrudFormState } from "@/hooks/crud";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  mode: FormMode;
  region?: RegionEditResponse;

  loading?: boolean;
  disableGuard?: boolean;

  onSubmit: (payload: FormData) => void;
}

const RegionForm = ({
  mode,
  region,
  loading = false,
  disableGuard = false,
  onSubmit,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("region");

  const tRegionType = useTranslations(
    "dashboard.regions.form.options.regionType",
  );

  const form = useRegionForm(region, onSubmit);

  const { isDirty, canSubmit } = useCrudFormState({ form });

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
    <FormWrapper isDirty={isDirty} disableGuard={disableGuard}>
      <FormHeader loading={loading} mode={mode} canSubmit={canSubmit} />

      <SideBySideFormContentWrapper
        left={LeftSideContent()}
        right={RightSideContent()}
      />
    </FormWrapper>
  );
};

export default RegionForm;
