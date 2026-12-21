import { z } from "zod";
import { idSchema } from "../primitives.schema";
import {
  playerMarketValueSortBySchema,
  sortOrderSchema,
} from "../enums.schema";

export const playerMarketValueMutationSchema = z
  .object({
    id: idSchema.optional().nullable(),
    date: z.string().min(1),
    market_value: z.number().nonnegative().nullable(),
  })
  .refine(({ market_value }) => market_value !== null, {
    message: "Market value is required",
    path: ["market_value"],
  });

export const upsertPlayerMarketValueSchema = playerMarketValueMutationSchema
  .array()
  .min(1);

export const playerMarketValuesQuerySchema = z.object({
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  sortBy: playerMarketValueSortBySchema.default("date"),
  sortOrder: sortOrderSchema.default("asc"),
});
