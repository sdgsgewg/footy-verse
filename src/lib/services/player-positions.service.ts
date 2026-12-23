import { getPlayerPositionsRepo } from "../repositories/player-positions.repo";
import { idSchema } from "../validations/primitives.schema";

export async function getPlayerPositionsService(playerId: string) {
  const parsedPlayerId = idSchema.parse(playerId);

  return getPlayerPositionsRepo(parsedPlayerId);
}
