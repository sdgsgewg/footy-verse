import { useCrudMutation } from "../useCrudMutation";
import { PlayerLookupResponse } from "@/types/player";
import { upsertPlayerMarketValue } from "@/lib/api/player-market-value";
import { playerMarketValueKeys } from "@/lib/react-query/keys/playerMarketValueKeys";
import { playerKeys } from "@/lib/react-query/keys/playerKeys";

interface UpsertPlayerMarketValuePayload {
  data: unknown;
}

export function useUpsertPlayerMarketValue(playerLookup: PlayerLookupResponse) {
  return useCrudMutation<UpsertPlayerMarketValuePayload>({
    mutationFn: ({ data }) => upsertPlayerMarketValue(playerLookup.id, data),

    invalidateQueries: [
      { queryKey: playerMarketValueKeys.list(playerLookup.id) },
      { queryKey: playerMarketValueKeys.edit(playerLookup.id) },

      { queryKey: playerKeys.lists() },
      { queryKey: playerKeys.detail(playerLookup.id) },
      { queryKey: playerKeys.summary(playerLookup.id) },
      { queryKey: playerKeys.profile(playerLookup.id) },
    ],

    entityKey: "playerMarketValue",

    action: "upsert",
  });
}
