import { useCrudMutation } from "../useCrudMutation";
import { PlayerLookupResponse } from "@/types/player";
import { updatePlayerNationalTeamCareer } from "@/lib/api/player-national-team-career";
import { playerNationalTeamCareerKeys } from "@/lib/react-query/keys/playerNationalTeamCareerKeys";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";
import { playerTransferKeys } from "@/lib/react-query/keys/playerTransferKeys";
import { playerShirtNumberKeys } from "@/lib/react-query/keys/playerShirtNumberKeys";
import { PlayerNationalTeamCareerLookupResponse } from "@/types/player-national-team-career";

interface UpdatePlayerNationalTeamCareerPayload {
  playerNationalTeamCareerId: string;
  data: unknown;
}

export function useUpdatePlayerNationalTeamCareer(
  playerLookup: PlayerLookupResponse,
  playerNationalTeamCareerLookup?: PlayerNationalTeamCareerLookupResponse,
) {
  return useCrudMutation<UpdatePlayerNationalTeamCareerPayload>({
    mutationFn: ({ playerNationalTeamCareerId, data }) =>
      updatePlayerNationalTeamCareer(
        playerLookup.id,
        playerNationalTeamCareerId,
        data,
      ),

    invalidateQueries: [
      { queryKey: playerNationalTeamCareerKeys.list(playerLookup.id) },
      {
        queryKey: playerNationalTeamCareerKeys.detail(
          playerLookup.id,
          playerNationalTeamCareerLookup
            ? playerNationalTeamCareerLookup.id
            : "",
        ),
      },
      {
        queryKey: playerNationalTeamCareerKeys.edit(
          playerLookup.id,
          playerNationalTeamCareerLookup
            ? playerNationalTeamCareerLookup.id
            : "",
        ),
      },

      { queryKey: playerKeys.lists() },
      { queryKey: playerKeys.detail(playerLookup.id) },
      { queryKey: playerKeys.summary(playerLookup.id) },

      { queryKey: playerTransferKeys.playerList(playerLookup.id) },

      { queryKey: playerShirtNumberKeys.clubTeam(playerLookup.id) },
      { queryKey: playerShirtNumberKeys.nationalTeam(playerLookup.id) },
    ],

    entityKey: "playerNationalTeamCareer",

    action: "update",

    getPayload: (variables) => variables.data,
  });
}
