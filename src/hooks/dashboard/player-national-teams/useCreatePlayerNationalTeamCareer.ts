import { useCrudMutation } from "../useCrudMutation";
import { PlayerLookupResponse } from "@/types/player";
import { createPlayerNationalTeamCareer } from "@/lib/api/player-national-team-career";
import { playerNationalTeamCareerKeys } from "@/lib/react-query/keys/playerNationalTeamCareerKeys";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";
import { playerTransferKeys } from "@/lib/react-query/keys/playerTransferKeys";
import { playerShirtNumberKeys } from "@/lib/react-query/keys/playerShirtNumberKeys";

interface CreatePlayerNationalTeamCareerPayload {
  data: unknown;
}

export function useCreatePlayerNationalTeamCareer(
  playerLookup: PlayerLookupResponse,
) {
  return useCrudMutation<CreatePlayerNationalTeamCareerPayload>({
    mutationFn: ({ data }) =>
      createPlayerNationalTeamCareer(playerLookup.id, data),

    invalidateQueries: [
      { queryKey: playerNationalTeamCareerKeys.list(playerLookup.id) },

      { queryKey: playerKeys.lists() },
      { queryKey: playerKeys.detail(playerLookup.id) },
      { queryKey: playerKeys.summary(playerLookup.id) },

      { queryKey: playerTransferKeys.playerList(playerLookup.id) },

      { queryKey: playerShirtNumberKeys.clubTeam(playerLookup.id) },
      { queryKey: playerShirtNumberKeys.nationalTeam(playerLookup.id) },
    ],

    entityKey: "playerNationalTeamCareer",

    action: "create",
  });
}
