import { getPlayerNationalitiesRepo } from "../repositories/player-nationalities.repo";
import { idSchema } from "../validations/primitives.schema";

export async function getPlayerNationalitiesService(playerId: string) {
  const parsedPlayerId = idSchema.parse(playerId);

  return getPlayerNationalitiesRepo(parsedPlayerId);
}
