import { UpsertPlayerMarketValueInput } from "@/types/player-market-value";
import {
  getPlayerMarketValuesForEditRepo,
  getPlayerMarketValuesRepo,
  upsertPlayerMarketValuesRepo,
} from "../repositories/player-market-values.repo";
import {
  playerMarketValuesQuerySchema,
  upsertPlayerMarketValueSchema,
} from "../validations/player-market-values/player-market-values.schema";
import { idSchema } from "../validations/primitives.schema";

export async function getPlayerMarketValuesService(
  playerId: string,
  query: unknown,
) {
  const parsedPlayerId = idSchema.parse(playerId);
  const parsed = playerMarketValuesQuerySchema.parse(query);

  return getPlayerMarketValuesRepo(parsedPlayerId, parsed);
}

export async function getPlayerMarketValuesForEditService(playerId: string) {
  const parsedPlayerId = idSchema.parse(playerId);

  return getPlayerMarketValuesForEditRepo(parsedPlayerId);
}

export async function upsertPlayerMarketValueService(
  playerId: string,
  input: UpsertPlayerMarketValueInput,
) {
  const parsedPlayerId = idSchema.parse(playerId);
  const parsed = upsertPlayerMarketValueSchema.parse(input);

  return upsertPlayerMarketValuesRepo(parsedPlayerId, parsed);
}
