export const playerPositionKeys = {
  all: ["player-positions"] as const,

  lists: () => [...playerPositionKeys.all, "list"] as const,

  list: (playerId: string) =>
    [...playerPositionKeys.lists(), playerId] as const,
};
