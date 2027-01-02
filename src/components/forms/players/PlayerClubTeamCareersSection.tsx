import React from "react";
import { FormContentWrapper } from "../base";
import { PlayerForm } from "@/hooks/dashboard/players";
import { useDashboardTranslations } from "@/hooks/translations";
import DynamicFormSection from "../shared/DynamicFormSection";
import PlayerShirtNumberSection from "../shared/PlayerShirtNumberSection";
import PlayerCareerSection from "../player-club-team-careers/PlayerCareerSection";
import PlayerTransferSection from "../player-club-team-careers/PlayerTransferSection";
import PlayerContractSection from "../player-club-team-careers/PlayerContractSection";

interface Props {
  form: PlayerForm;
}

const PlayerClubTeamCareersSection = ({ form }: Props) => {
  const { tForm } = useDashboardTranslations("playerClubTeamCareer");

  const arrayFieldName = "club_team_careers";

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
            minItems={0}
            onAdd={() =>
              careersField.pushValue({
                id: null,
                club_team_id: null,
                player_career_id: null,

                career: {
                  id: null,
                  joined_at: null,
                  left_at: null,
                },

                transfer: {
                  id: null,
                  from_club_team_id: null,
                  to_club_team_id: null,
                  transfer_type: "",
                  transfer_fee: null,
                  transfer_date: "",
                },

                contracts: [],

                shirt_numbers: [],
              })
            }
            onRemove={(index) => careersField.removeValue(index)}
          >
            {(careerIndex) => (
              <div className="space-y-8">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <PlayerCareerSection
                    form={form}
                    fields={{
                      club_team_id: `${arrayFieldName}[${careerIndex}].club_team_id`,
                      career: `${arrayFieldName}[${careerIndex}].career`,
                      transfer: `${arrayFieldName}[${careerIndex}].transfer`,
                      shirt_numbers: `${arrayFieldName}[${careerIndex}].shirt_numbers`,
                    }}
                  />

                  <PlayerTransferSection
                    form={form}
                    fields={{
                      career: `${arrayFieldName}[${careerIndex}].career`,
                      transfer: `${arrayFieldName}[${careerIndex}].transfer`,
                    }}
                  />
                </div>

                <div className="flex flex-col gap-8">
                  <PlayerContractSection
                    form={form}
                    fields={{
                      career: `${arrayFieldName}[${careerIndex}].career`,
                      contracts: `${arrayFieldName}[${careerIndex}].contracts`,
                    }}
                  />

                  <PlayerShirtNumberSection
                    form={form}
                    fields={{
                      career: `${arrayFieldName}[${careerIndex}].career`,
                      shirt_numbers: `${arrayFieldName}[${careerIndex}].shirt_numbers`,
                    }}
                    entityType="clubTeam"
                    minItems={0}
                  />
                </div>
              </div>
            )}
          </DynamicFormSection>
        )}
      </form.Field>
    </FormContentWrapper>
  );
};

export default PlayerClubTeamCareersSection;
