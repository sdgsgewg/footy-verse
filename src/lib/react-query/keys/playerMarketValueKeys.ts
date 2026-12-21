import { PlayerMarketValueQuery } from "@/types/player-market-value";

export const playerMarketValueKeys = {
  all: ["player-market-values"] as const,

  lists: () => [...playerMarketValueKeys.all, "list"] as const,

  list: (playerId: string, params?: PlayerMarketValueQuery) =>
    [...playerMarketValueKeys.lists(), playerId, params] as const,

  edits: () => [...playerMarketValueKeys.all, "edit"] as const,

  edit: (playerId: string) =>
    [...playerMarketValueKeys.edits(), playerId] as const,
};
