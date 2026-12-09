import {
  PlayerClubTeamCareerLookupResponse,
  UpsertPlayerClubTeamCareerInput,
} from "@/types/player-club-team-career";
import { useCreatePlayerClubTeamCareer } from "./useCreatePlayerClubTeamCareer";
import { PlayerLookupResponse } from "@/types/player";
import { useUpdatePlayerClubTeamCareer } from "./useUpdatePlayerClubTeamCareer";

type SubmitOptions = {
  playerClubTeamCareerId?: string;
  payload: UpsertPlayerClubTeamCareerInput;

  onSuccess?: () => void;
};

export function usePlayerClubTeamCareerSubmit(
  playerLookup: PlayerLookupResponse,
  playerClubTeamCareerLookup?: PlayerClubTeamCareerLookupResponse,
) {
  const createMutation = useCreatePlayerClubTeamCareer(playerLookup);
  const updateMutation = useUpdatePlayerClubTeamCareer(
    playerLookup,
    playerClubTeamCareerLookup,
  );

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const isCreating = createMutation.isPending;
  const isUpdating = updateMutation.isPending;

  const submit = ({
    playerClubTeamCareerId,
    payload,
    onSuccess,
  }: SubmitOptions) => {
    if (playerLookup.id && playerClubTeamCareerId) {
      updateMutation.mutate(
        {
          playerClubTeamCareerId,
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
