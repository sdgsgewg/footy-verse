"use client";

import { EditPlayerNationalTeamCareerForm as EditPlayerNationalTeamCareerFormApi } from "@/hooks/dashboard/player-national-team-careers";

import FormContentWrapper from "../../base/FormContentWrapper";
import PlayerCareerSection from "./PlayerCareerSection";
import PlayerShirtNumberSection from "../../shared/PlayerShirtNumberSection";
import { BaseForm } from "../../base";

interface Props {
  form: EditPlayerNationalTeamCareerFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const EditPlayerNationalTeamCareerForm = ({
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
        <PlayerCareerSection form={form} />

        <PlayerShirtNumberSection
          form={form}
          fields={{
            career: "career",
            shirt_numbers: "shirt_numbers",
          }}
          entityType="nationalTeam"
          minItems={1}
        />
      </FormContentWrapper>
    </BaseForm>
  );
};

export default EditPlayerNationalTeamCareerForm;
