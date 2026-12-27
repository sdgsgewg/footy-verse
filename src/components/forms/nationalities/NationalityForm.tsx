"use client";

import { NationalityEditResponse } from "@/types/nationality";
import { FormMode } from "@/types/form";

import { useNationalityForm } from "@/hooks/dashboard/nationalities";
import { useConfederationOptions } from "@/hooks/confederations/useConfederationOptions";

import { ImageField, SelectField, TextField } from "../fields";

import { FormHeader, FormWrapper, SideBySideFormContentWrapper } from "../base";
import { useCrudFormState } from "@/hooks/crud";
import { useSubregionOptions } from "@/hooks/dashboard/regions";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  mode: FormMode;
  nationality?: NationalityEditResponse;

  loading?: boolean;
  disableGuard?: boolean;

  onSubmit: (payload: FormData) => void;
}

const NationalityForm = ({
  mode,
  nationality,
  loading = false,
  disableGuard = false,
  onSubmit,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } = useDashboardTranslations("nationality");

  const form = useNationalityForm(nationality, onSubmit);

  const { isDirty, canSubmit } = useCrudFormState({ form });

  const { confederationOptions, loading: isConfederationLoading } =
    useConfederationOptions();

  const { subregionOptions, loading: isSubregionOptionsLoading } =
    useSubregionOptions();

  const handleSubmit = () => {
    form.handleSubmit();
  };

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
    <FormWrapper isDirty={isDirty} disableGuard={disableGuard}>
      {/* <form
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      > */}
      <FormHeader
        loading={loading}
        mode={mode}
        canSubmit={canSubmit}
        onSubmit={handleSubmit}
      />

      <SideBySideFormContentWrapper
        left={LeftSideContent()}
        right={RightSideContent()}
      />
      {/* </form> */}
    </FormWrapper>
  );
};

export default NationalityForm;
