"use client";

import { useTranslations } from "next-intl";
import FormSection from "../base/FormSection";
import { ComboboxField, SelectField } from "../fields";
import { useNationalityOptions } from "@/hooks/nationalities";
import { useRegionOptions } from "@/hooks/dashboard/regions";
import { useConfederationOptions } from "@/hooks/confederations/useConfederationOptions";
import { useCompetitionScopeOptions } from "@/hooks/dashboard/competition-scopes";
import { CompetitionForm } from "@/hooks/dashboard/competitions";
import { useCommonTranslations } from "@/hooks/translations";

interface Props {
  form: CompetitionForm;
}

const ScopeAndLocationSection = ({ form }: Props) => {
  const tForm = useTranslations("dashboard.competitions.form.scopeAndLocation");
  const tLabels = useTranslations(
    "dashboard.competitions.form.labels.scopeAndLocation",
  );
  const tPlaceholders = useTranslations(
    "dashboard.competitions.form.placeholders.scopeAndLocation",
  );

  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();

  const { competitionScopeOptions, loading: isCompetitionScopeLoading } =
    useCompetitionScopeOptions();

  const { confederationOptions, loading: isConfederationLoading } =
    useConfederationOptions();

  const { nationalityOptions, loading: isNationalityLoading } =
    useNationalityOptions();

  const { regionOptions, loading: isRegionLoading } = useRegionOptions();

  return (
    <FormSection title={tForm("title")}>
      {/* Competition Scope */}
      <form.Field name="competition_scope_id">
        {(field) => (
          <SelectField
            field={field}
            label={tLabels("scope")}
            placeholder={tPlaceholders("scope")}
            loading={isCompetitionScopeLoading}
            options={competitionScopeOptions}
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
          />
        )}
      </form.Field>

      {/* Country */}
      <form.Field name="nationality_id">
        {(field) => (
          <ComboboxField
            field={field}
            entityKey="nationality"
            label={tLabels("nationality")}
            options={nationalityOptions}
            placeholder={tPlaceholders("nationality")}
            loading={isNationalityLoading}
          />
        )}
      </form.Field>

      {/* Region */}
      <form.Field name="region_id">
        {(field) => (
          <SelectField
            field={field}
            label={tCommonLabels("region")}
            placeholder={tCommonPlaceholders("region")}
            loading={isRegionLoading}
            options={regionOptions}
          />
        )}
      </form.Field>
    </FormSection>
  );
};

export default ScopeAndLocationSection;
