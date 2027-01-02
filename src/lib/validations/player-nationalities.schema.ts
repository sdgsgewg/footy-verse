import { z } from "zod";
import { idSchema, nullableIdSchema } from "./primitives.schema";

export const playerNationalityMutationSchema = z.object({
  id: nullableIdSchema,
  nation_id: idSchema,
  display_order: z.number().int().min(1).max(99),
});

export const upsertPlayerNationalitySchema = playerNationalityMutationSchema;
