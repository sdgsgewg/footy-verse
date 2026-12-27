import { deletePlayerNationalTeamCareer } from "@/lib/api/player-national-team-career";
import { useCrudMutation } from "../useCrudMutation";
import { playerNationalTeamCareerKeys } from "@/lib/react-query/keys/playerNationalTeamCareerKeys";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";

interface DeletePlayerNationalTeamCareerPayload {
  playerNationalTeamCareerId: string;
  data: unknown;
}

export function useDeletePlayerNationalTeamCareer(playerId: string) {
  return useCrudMutation<DeletePlayerNationalTeamCareerPayload>({
    mutationFn: ({ playerNationalTeamCareerId }) =>
      deletePlayerNationalTeamCareer(playerId, playerNationalTeamCareerId),

    invalidateQueries: [
      { queryKey: playerKeys.detail(playerId) },
      { queryKey: playerKeys.summary(playerId) },

      { queryKey: playerNationalTeamCareerKeys.lists() },
    ],

    entityKey: "playerNationalTeamCareer",

    action: "delete",

    getPayload: ({ data }) => data,
  });
}
