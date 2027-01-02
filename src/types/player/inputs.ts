import z from "zod";

import {
  playersQuerySchema,
  groupedPlayersQuerySchema,
  upsertPlayerSchema,
} from "@/lib/validations/players/players.schema";
import { upsertPlayerPositionSchema } from "@/lib/validations/player-positions.schema";
import { upsertPlayerNationalitySchema } from "@/lib/validations/player-nationalities.schema";

/**
 * Input dari client (dari URL / API route)
 */
export type PlayerQuery = Partial<z.input<typeof playersQuerySchema>>;

/**
 * Khusus dipakai setelah parse, termasuk state React
 */
export type PlayerFilter = z.infer<typeof playersQuerySchema>;

export type GroupedPlayerQuery = Partial<
  z.input<typeof groupedPlayersQuerySchema>
>;

export type GroupedPlayerFilter = z.infer<typeof groupedPlayersQuerySchema>;

// Mutation

export type UpsertPlayerInput = z.infer<typeof upsertPlayerSchema>;

export type UpsertPlayerPositionInput = z.infer<
  typeof upsertPlayerPositionSchema
>;

export type UpsertPlayerNationalityInput = z.infer<
  typeof upsertPlayerNationalitySchema
>;
