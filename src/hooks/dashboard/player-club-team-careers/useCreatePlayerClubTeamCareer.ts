import { useCrudMutation } from "../useCrudMutation";
import { createPlayerClubTeamCareer } from "@/lib/api/player-club-team-career";
import { playerClubTeamCareerKeys } from "@/lib/react-query/keys/playerClubTeamCareerKeys";
import { PlayerLookupResponse } from "@/types/player";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";
import { playerTransferKeys } from "@/lib/react-query/keys/playerTransferKeys";
import { playerShirtNumberKeys } from "@/lib/react-query/keys/playerShirtNumberKeys";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";

interface CreatePlayerClubTeamCareerPayload {
  data: unknown;
}

export function useCreatePlayerClubTeamCareer(
  playerLookup: PlayerLookupResponse,
) {
  return useCrudMutation<CreatePlayerClubTeamCareerPayload>({
    mutationFn: ({ data }) => createPlayerClubTeamCareer(playerLookup.id, data),

    invalidateQueries: [
      { queryKey: playerClubTeamCareerKeys.list(playerLookup.id) },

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

    action: "create",
  });
}
