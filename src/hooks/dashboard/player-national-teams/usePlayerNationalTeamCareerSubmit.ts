import { PlayerLookupResponse } from "@/types/player";
import {
  PlayerNationalTeamCareerCreateInput,
  PlayerNationalTeamCareerLookupResponse,
  PlayerNationalTeamCareerUpdateInput,
} from "@/types/player-national-team-career";
import { useCreatePlayerNationalTeamCareer } from "./useCreatePlayerNationalTeamCareer";
import { useUpdatePlayerNationalTeamCareer } from "./useUpdatePlayerNationalTeamCareer";

type SubmitOptions = {
  playerNationalTeamCareerId?: string;
  payload:
    | PlayerNationalTeamCareerCreateInput
    | PlayerNationalTeamCareerUpdateInput;

  onSuccess?: () => void;
};

export function usePlayerNationalTeamCareerSubmit(
  playerLookup: PlayerLookupResponse,
  playerNationalTeamCareerLookup?: PlayerNationalTeamCareerLookupResponse,
) {
  const createMutation = useCreatePlayerNationalTeamCareer(playerLookup);
  const updateMutation = useUpdatePlayerNationalTeamCareer(
    playerLookup,
    playerNationalTeamCareerLookup!,
  );

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isCreating = createMutation.isPending;
  const isUpdating = updateMutation.isPending;

  const submit = ({
    playerNationalTeamCareerId,
    payload,
    onSuccess,
  }: SubmitOptions) => {
    if (playerLookup.id && playerNationalTeamCareerId) {
      updateMutation.mutate(
        {
          playerNationalTeamCareerId,
          data: payload,
        },
        { onSuccess },
      );
      return;
    }

    createMutation.mutate({ data: payload }, { onSuccess });
  };

  return {
    submit,
    isSubmitting,
    isCreating,
    isUpdating,
  };
}
