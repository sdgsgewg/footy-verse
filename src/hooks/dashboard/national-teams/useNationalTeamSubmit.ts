import { UpsertNationalTeamsInput } from "@/types/national-team";
import { NationalityLookupResponse } from "@/types/nationality";
import { useUpsertNationalTeams } from "./useUpsertNationalTeams";

type SubmitOptions = {
  payload: UpsertNationalTeamsInput;

  onSuccess?: () => void;
};

export function useNationalTeamSubmit(
  nationalityLookup: NationalityLookupResponse,
) {
  const upsertMutation = useUpsertNationalTeams(nationalityLookup);

  const isSubmitting = upsertMutation.isPending;

  const submit = ({ payload, onSuccess }: SubmitOptions) => {
    upsertMutation.mutate({ data: payload }, { onSuccess });
  };

  return {
    submit,
    isSubmitting,
  };
}
