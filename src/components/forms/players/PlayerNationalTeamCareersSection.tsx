import React from "react";
import { FormContentWrapper } from "../base";
import { PlayerForm } from "@/hooks/dashboard/players";
import { useDashboardTranslations } from "@/hooks/translations";
import { useNationalTeamOptions } from "@/hooks/national-teams";
import DynamicFormSection from "../shared/DynamicFormSection";
import { ComboboxField, DateField } from "../fields";
import { parseDateString } from "@/lib/utils/date";
import PlayerShirtNumberSection from "../shared/PlayerShirtNumberSection";

interface Props {
  form: PlayerForm;
}

const PlayerNationalTeamCareersSection = ({ form }: Props) => {
  const { tForm, tLabels, tPlaceholders } = useDashboardTranslations(
    "playerNationalTeamCareer",
  );

  const arrayFieldName = "national_team_careers";

  const { nationalTeamOptions, loading: isNationalTeamOptionsLoading } =
    useNationalTeamOptions();

  return (
    <FormContentWrapper className="space-y-5">
      <form.Field name={arrayFieldName} mode="array">
        {(careersField) => (
          <DynamicFormSection
            title={tForm("career.title")}
            noData={tForm("career.noData")}
            itemCount={
              careersField.state.value ? careersField.state.value.length : 0
            }
            onAdd={() =>
              careersField.pushValue({
                id: null,
                national_team_id: "",
                player_career_id: null,

                career: {
                  id: null,
                  joined_at: null,
                  left_at: null,
                },

                shirt_numbers: [
                  {
                    shirt_number: null,
                    start_date: "",
                    end_date: "",
                  },
                ],
              })
            }
            onRemove={(index) => careersField.removeValue(index)}
          >
            {(careerIndex) => (
              <div className="space-y-5">
                {/* National Team */}
                <form.Field
                  name={`${arrayFieldName}[${careerIndex}].national_team_id`}
                >
                  {(field) => (
                    <ComboboxField
                      field={field}
                      entityKey="nationalTeam"
                      label={tLabels("career.nation")}
                      loading={isNationalTeamOptionsLoading}
                      options={nationalTeamOptions}
                      placeholder={tPlaceholders("career.nation") || ""}
                      required
                    />
                  )}
                </form.Field>

                {/* Join Date */}
                <form.Field
                  name={`${arrayFieldName}[${careerIndex}].career.left_at`}
                >
                  {(leftAtField) => (
                    <form.Field
                      name={`${arrayFieldName}[${careerIndex}].career.joined_at`}
                      listeners={{
                        onChange: ({ value }) => {
                          if (!value) return;

                          form.setFieldValue(
                            `${arrayFieldName}[${careerIndex}].shirt_numbers[0].start_date`,
                            value,
                          );
                        },
                      }}
                    >
                      {(field) => (
                        <DateField
                          field={field}
                          label={tLabels("career.joinedAt")}
                          placeholder={tPlaceholders("career.joinedAt") || ""}
                          endMonth={new Date(2100, 11, 31)}
                          maxDate={parseDateString(leftAtField.state.value)}
                          required
                        />
                      )}
                    </form.Field>
                  )}
                </form.Field>

                {/* Left Date */}
                <form.Field
                  name={`${arrayFieldName}[${careerIndex}].career.joined_at`}
                >
                  {(joinedAtField) => (
                    <form.Field
                      name={`${arrayFieldName}[${careerIndex}].career.left_at`}
                    >
                      {(field) => (
                        <DateField
                          field={field}
                          label={tLabels("career.leftAt")}
                          placeholder={tPlaceholders("career.leftAt") || ""}
                          startMonth={parseDateString(
                            joinedAtField.state.value,
                          )}
                          endMonth={new Date(2100, 11, 31)}
                          minDate={parseDateString(joinedAtField.state.value)}
                        />
                      )}
                    </form.Field>
                  )}
                </form.Field>

                {/* Shirt Numbers */}
                <PlayerShirtNumberSection
                  form={form}
                  fields={{
                    career: `${arrayFieldName}[${careerIndex}].career`,
                    shirt_numbers: `${arrayFieldName}[${careerIndex}].shirt_numbers`,
                  }}
                  entityType="nationalTeam"
                  minItems={1}
                />
              </div>
            )}
          </DynamicFormSection>
        )}
      </form.Field>
    </FormContentWrapper>
  );
};

export default PlayerNationalTeamCareersSection;
