import { z } from "zod";

import { upsertPlayerMarketValueSchema } from "./player-market-values.schema";

export const playerMarketValueFormSchema = z.object({
  marketValues: upsertPlayerMarketValueSchema,
});

export type PlayerMarketValueFormValues = z.infer<
  typeof playerMarketValueFormSchema
>;
