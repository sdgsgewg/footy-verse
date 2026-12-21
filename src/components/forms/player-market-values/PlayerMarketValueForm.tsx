"use client";

import {
  PlayerMarketValueEditResponse,
  UpsertPlayerMarketValueInput,
} from "@/types/player-market-value";

import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import FormContentWrapper from "../base/FormContentWrapper";

import { usePlayerMarketValueForm } from "@/hooks/dashboard/player-market-values";
import { useCrudFormState } from "@/hooks/crud";
import PlayerMarketValueSection from "./PlayerMarketValueSection";

interface Props {
  playerMarketValues?: PlayerMarketValueEditResponse[];

  loading?: boolean;
  onSubmit: (payload: UpsertPlayerMarketValueInput) => void;
}

const PlayerMarketValueForm = ({
  playerMarketValues,
  loading = false,
  onSubmit,
}: Props) => {
  const form = usePlayerMarketValueForm({ playerMarketValues, onSubmit });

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
          <PlayerMarketValueSection form={form} minItems={1} />
        </FormContentWrapper>
      </form>
    </FormWrapper>
  );
};

export default PlayerMarketValueForm;
