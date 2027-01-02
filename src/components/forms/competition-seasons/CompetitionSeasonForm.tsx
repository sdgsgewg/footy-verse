"use client";

import { CompetitionSeasonForm as CompetitionSeasonFormApi } from "@/hooks/dashboard/competition-seasons";

import { BaseForm, FormContentWrapper } from "../base";
import { parseDateString } from "@/lib/utils/date";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";
import { DateField, TextField } from "../fields";

interface Props {
  form: CompetitionSeasonFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const CompetitionSeasonForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();
  const { tLabels, tPlaceholders } =
    useDashboardTranslations("competitionSeason");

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
            />
          )}
        </form.Field>

        {/* Season Label */}
        <form.Field name="season_label">
          {(field) => (
            <TextField
              field={field}
              label={tLabels("seasonLabel")}
              placeholder={tPlaceholders("seasonLabel")}
              required
            />
          )}
        </form.Field>

        {/* Start Date */}
        <form.Field name="end_date">
          {(endDateField) => (
            <form.Field name="start_date">
              {(startDateField) => (
                <DateField
                  field={startDateField}
                  label={tCommonLabels("startDate")}
                  placeholder={tCommonPlaceholders("startDate") || ""}
                  endMonth={new Date(2100, 11, 31)}
                  maxDate={parseDateString(endDateField.state.value)}
                  required
                />
              )}
            </form.Field>
          )}
        </form.Field>

        {/* End Date */}
        <form.Field name="start_date">
          {(startDateField) => (
            <form.Field name="end_date">
              {(endDateField) => (
                <DateField
                  field={endDateField}
                  label={tCommonLabels("endDate")}
                  placeholder={tCommonPlaceholders("endDate") || ""}
                  startMonth={parseDateString(startDateField.state.value)}
                  endMonth={new Date(2100, 11, 31)}
                  minDate={parseDateString(startDateField.state.value)}
                  required
                />
              )}
            </form.Field>
          )}
        </form.Field>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default CompetitionSeasonForm;
