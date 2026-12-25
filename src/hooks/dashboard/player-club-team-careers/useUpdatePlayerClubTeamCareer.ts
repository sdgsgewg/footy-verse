import { useCrudMutation } from "../useCrudMutation";
import { updatePlayerClubTeamCareer } from "@/lib/api/player-club-team-career";
import { playerClubTeamCareerKeys } from "@/lib/react-query/keys/playerClubTeamCareerKeys";
import { PlayerLookupResponse } from "@/types/player";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";
import { playerTransferKeys } from "@/lib/react-query/keys/playerTransferKeys";
import { playerShirtNumberKeys } from "@/lib/react-query/keys/playerShirtNumberKeys";
import { PlayerClubTeamCareerLookupResponse } from "@/types/player-club-team-career";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";

interface UpdatePlayerClubTeamCareerPayload {
  playerClubTeamCareerId: string;
  data: unknown;
}

export function useUpdatePlayerClubTeamCareer(
  playerLookup: PlayerLookupResponse,
  playerClubTeamCareerLookup?: PlayerClubTeamCareerLookupResponse,
) {
  return useCrudMutation<UpdatePlayerClubTeamCareerPayload>({
    mutationFn: ({ playerClubTeamCareerId, data }) =>
      updatePlayerClubTeamCareer(playerLookup.id, playerClubTeamCareerId, data),

    invalidateQueries: [
      { queryKey: playerClubTeamCareerKeys.list(playerLookup.id) },
      {
        queryKey: playerClubTeamCareerKeys.detail(
          playerLookup.id,
          playerClubTeamCareerLookup ? playerClubTeamCareerLookup.id : "",
        ),
      },
      {
        queryKey: playerClubTeamCareerKeys.edit(
          playerLookup.id,
          playerClubTeamCareerLookup ? playerClubTeamCareerLookup.id : "",
        ),
      },

      { queryKey: playerKeys.lists() },
      { queryKey: playerKeys.detail(playerLookup.id) },
      { queryKey: playerKeys.summary(playerLookup.id) },
      { queryKey: playerKeys.profile(playerLookup.id) },

      { queryKey: playerMarketValueKeys.list(playerLookup.id) },

      { queryKey: playerTransferKeys.playerList(playerLookup.id) },

      { queryKey: playerShirtNumberKeys.clubTeam(playerLookup.id) },
      { queryKey: playerShirtNumberKeys.nationalTeam(playerLookup.id) },
    ],

    entityKey: "playerClubTeamCareer",

    action: "update",

    getPayload: (variables) => variables.data,
  });
}
