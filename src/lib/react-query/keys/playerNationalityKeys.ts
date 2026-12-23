export const playerNationalityKeys = {
  all: ["player-nationalities"] as const,

  lists: () => [...playerNationalityKeys.all, "list"] as const,

  list: (playerId: string) =>
    [...playerNationalityKeys.lists(), playerId] as const,
};
