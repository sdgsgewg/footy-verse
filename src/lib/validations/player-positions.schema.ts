import { z } from "zod";
import { idSchema, nullableIdSchema } from "./primitives.schema";

export const playerPositionMutationSchema = z.object({
  id: nullableIdSchema,
  position_id: idSchema,
  display_order: z.number().int().min(1).max(99),
});

export const upsertPlayerPositionSchema = playerPositionMutationSchema;
