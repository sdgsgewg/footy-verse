"use client";

import { PlayerClubTeamCareerForm as PlayerClubTeamCareerFormApi } from "@/hooks/dashboard/player-club-team-careers";

import { BaseForm, FormContentWrapper } from "../base";
import PlayerContractSection from "./PlayerContractSection";
import PlayerCareerSection from "./PlayerCareerSection";
import PlayerTransferSection from "./PlayerTransferSection";
import PlayerShirtNumberSection from "../shared/PlayerShirtNumberSection";

interface Props {
  form: PlayerClubTeamCareerFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const PlayerClubTeamCareerForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="xl:grid-cols-6">
            <PlayerCareerSection
              form={form}
              fields={{
                club_team_id: "club_team_id",
                career: "career",
                transfer: "transfer",
                shirt_numbers: "shirt_numbers",
              }}
            />
          </div>

          <div className="xl:grid-cols-6">
            <PlayerTransferSection
              form={form}
              fields={{
                career: "career",
                transfer: "transfer",
              }}
            />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <PlayerContractSection
            form={form}
            fields={{
              career: "career",
              contracts: "contracts",
            }}
          />

          <PlayerShirtNumberSection
            form={form}
            fields={{
              career: "career",
              shirt_numbers: "shirt_numbers",
            }}
            entityType="clubTeam"
            minItems={0}
          />
        </div>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default PlayerClubTeamCareerForm;
