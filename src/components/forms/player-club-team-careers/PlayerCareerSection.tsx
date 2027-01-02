"use client";

import { useTranslations } from "next-intl";
import FormSection from "../base/FormSection";
import ComboboxField from "../fields/ComboboxField";
import DateField from "../fields/DateField";
import { useClubTeamOptions } from "@/hooks/club-teams";
import { parseDateString } from "@/lib/utils/date";
import { withFieldGroup } from "@/lib/forms/form-hook";

type PlayerCareerGroupValues = {
  club_team_id?: string | null;
  career: {
    joined_at?: string | null;
    left_at?: string | null;
  };
  transfer: {
    to_club_team_id?: string | null;
    transfer_date: string;
  };
  shirt_numbers?: Array<{
    start_date: string;
  }>;
};

const defaultValues: PlayerCareerGroupValues = {
  club_team_id: null,
  career: {
    joined_at: null,
    left_at: null,
  },
  transfer: {
    to_club_team_id: null,
    transfer_date: "",
  },
  shirt_numbers: [],
};

const PlayerClubTeamCareerSection = withFieldGroup({
  defaultValues,
  render: function Render({ group }) {
    const tForm = useTranslations(
      "dashboard.playerClubTeamCareers.form.career",
    );

    const tLabels = useTranslations(
      "dashboard.playerClubTeamCareers.form.labels.career",
    );

    const tPlaceholders = useTranslations(
      "dashboard.playerClubTeamCareers.form.placeholders.career",
    );

    const { clubTeamOptions, loading: isClubTeamOptionsLoading } =
      useClubTeamOptions();

    return (
      <FormSection title={tForm("title")}>
        <div className="grid grid-cols-1 gap-4">
          {/* Club Team */}
          <group.Field
            name="club_team_id"
            listeners={{
              onChange: ({ value }) => {
                group.setFieldValue("transfer.to_club_team_id", value);
              },
            }}
          >
            {(field) => (
              <ComboboxField
                field={field}
                entityKey="club"
                label={tLabels("club")}
                loading={isClubTeamOptionsLoading}
                options={clubTeamOptions}
                placeholder={tPlaceholders("club")}
              />
            )}
          </group.Field>

          {/* Join Date */}
          <group.Field name="career.left_at">
            {(leftAtField) => (
              <group.Field
                name="career.joined_at"
                listeners={{
                  onChange: ({ value }) => {
                    if (!value) return;

                    const firstShirtNumberRecord =
                      group.getFieldValue("shirt_numbers[0]");

                    group.setFieldValue("transfer.transfer_date", value);

                    if (firstShirtNumberRecord) {
                      group.setFieldValue(
                        "shirt_numbers[0].start_date",
                        value,
                      );
                    }
                  },
                }}
              >
                {(joinedAtField) => (
                  <DateField
                    field={joinedAtField}
                    label={tLabels("joinedAt")}
                    placeholder={tPlaceholders("joinedAt") || ""}
                    endMonth={new Date(2100, 11, 31)}
                    maxDate={parseDateString(leftAtField.state.value)}
                  />
                )}
              </group.Field>
            )}
          </group.Field>

          {/* Left Date */}
          <group.Field name="career.joined_at">
            {(joinedAtField) => (
              <group.Field name="career.left_at">
                {(leftAtField) => (
                  <DateField
                    field={leftAtField}
                    label={tLabels("leftAt")}
                    placeholder={tPlaceholders("leftAt") || ""}
                    startMonth={parseDateString(joinedAtField.state.value)}
                    endMonth={new Date(2100, 11, 31)}
                    minDate={parseDateString(joinedAtField.state.value)}
                  />
                )}
              </group.Field>
            )}
          </group.Field>
        </div>
      </FormSection>
    );
  },
});

export default PlayerClubTeamCareerSection;
