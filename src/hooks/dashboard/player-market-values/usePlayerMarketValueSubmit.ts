import { PlayerLookupResponse } from "@/types/player";
import { UpsertPlayerMarketValueInput } from "@/types/player-market-value";
import { useUpsertPlayerMarketValue } from "./useUpsertPlayerMarketValue";

type SubmitOptions = {
  playerMarketValueId?: string;
  payload: UpsertPlayerMarketValueInput;

  onSuccess?: () => void;
};

export function usePlayerMarketValueSubmit(playerLookup: PlayerLookupResponse) {
  const upsertMutation = useUpsertPlayerMarketValue(playerLookup);

  const isSubmitting = upsertMutation.isPending;

  const submit = ({ payload, onSuccess }: SubmitOptions) => {
    upsertMutation.mutate({ data: payload }, { onSuccess });
  };

  return {
    submit,
    isSubmitting,
  };
}
