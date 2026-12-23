"use client";

import {
  NationalTeamEditResponse,
  UpsertNationalTeamsInput,
} from "@/types/national-team";

import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import FormContentWrapper from "../base/FormContentWrapper";

import { useNationalTeamForm } from "@/hooks/dashboard/national-teams";
import { useCrudFormState } from "@/hooks/crud";

import NationalTeamSection from "./NationalTeamSection";

interface Props {
  nationalTeams?: NationalTeamEditResponse[];
  loading?: boolean;
  onSubmit: (payload: UpsertNationalTeamsInput) => void;
}

const NationalTeamForm = ({
  nationalTeams,
  loading = false,
  onSubmit,
}: Props) => {
  const form = useNationalTeamForm({ nationalTeams, onSubmit });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormWrapper isDirty={isDirty}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      >
        <FormHeader loading={loading} mode="upsert" canSubmit={canSubmit} />

        <FormContentWrapper className="space-y-5">
          <NationalTeamSection form={form} minItems={1} />
        </FormContentWrapper>
      </form>
    </FormWrapper>
  );
};

export default NationalTeamForm;
