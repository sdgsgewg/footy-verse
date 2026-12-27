import { deletePlayerClubTeamCareer } from "@/lib/api/player-club-team-career";
import { useCrudMutation } from "../useCrudMutation";
import { playerClubTeamCareerKeys } from "@/lib/react-query/keys/playerClubTeamCareerKeys";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";

interface DeletePlayerClubTeamCareerPayload {
  playerClubTeamCareerId: string;
  data: unknown;
}

export function useDeletePlayerClubTeamCareer(playerId: string) {
  return useCrudMutation<DeletePlayerClubTeamCareerPayload>({
    mutationFn: ({ playerClubTeamCareerId }) =>
      deletePlayerClubTeamCareer(playerId, playerClubTeamCareerId),

    invalidateQueries: [
      { queryKey: playerKeys.detail(playerId) },
      { queryKey: playerKeys.summary(playerId) },
      { queryKey: playerKeys.profile(playerId) },

      { queryKey: playerClubTeamCareerKeys.lists() },
    ],

    entityKey: "playerClubTeamCareer",

    action: "delete",

    getPayload: ({ data }) => data,
  });
}
