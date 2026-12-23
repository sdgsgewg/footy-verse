"use client";

import { ClubTeamEditResponse, UpsertClubTeamsInput } from "@/types/club-team";

import FormWrapper from "../base/FormWrapper";
import FormHeader from "../base/FormHeader";
import FormContentWrapper from "../base/FormContentWrapper";

import { useClubTeamForm } from "@/hooks/dashboard/club-teams";
import { useCrudFormState } from "@/hooks/crud";

import ClubTeamSection from "./ClubTeamSection";

interface Props {
  clubTeams?: ClubTeamEditResponse[];
  loading?: boolean;
  onSubmit: (payload: UpsertClubTeamsInput) => void;
}

const ClubTeamForm = ({ clubTeams, loading = false, onSubmit }: Props) => {
  const form = useClubTeamForm({ clubTeams, onSubmit });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormWrapper isDirty={isDirty}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FormHeader loading={loading} mode="upsert" canSubmit={canSubmit} />

        <FormContentWrapper className="space-y-5">
          <ClubTeamSection form={form} minItems={1} />
        </FormContentWrapper>
      </form>
    </FormWrapper>
  );
};

export default ClubTeamForm;
