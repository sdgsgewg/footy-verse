import {
  playerMarketValuesQuerySchema,
  upsertPlayerMarketValueSchema,
} from "@/lib/validations/player-market-values/player-market-values.schema";
import z from "zod";

/**
 * Input dari client (dari URL / API route)
 */
export type PlayerMarketValueQuery = Partial<
  z.input<typeof playerMarketValuesQuerySchema>
>;

/**
 * Khusus dipakai setelah parse, termasuk state React
 */
export type PlayerMarketValueFilter = z.infer<
  typeof playerMarketValuesQuerySchema
>;

export type UpsertPlayerMarketValueInput = z.infer<
  typeof upsertPlayerMarketValueSchema
>;
