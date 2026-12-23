import { ClubLookupResponse } from "@/types/club";
import { UpsertClubTeamsInput } from "@/types/club-team";
import { useUpsertClubTeams } from "./useUpsertClubTeams";

type SubmitOptions = {
  payload: UpsertClubTeamsInput;

  onSuccess?: () => void;
};

export function useClubTeamSubmit(clubLookup: ClubLookupResponse) {
  const upsertMutation = useUpsertClubTeams(clubLookup);

  const isSubmitting = upsertMutation.isPending;

  const submit = ({ payload, onSuccess }: SubmitOptions) => {
    upsertMutation.mutate({ data: payload }, { onSuccess });
  };

  return {
    submit,
    isSubmitting,
  };
}
