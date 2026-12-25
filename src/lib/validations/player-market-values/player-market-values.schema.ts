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
  .min(1)
  .superRefine((playerMarketValues, ctx) => {
    const seen = new Map<string, number>();

    playerMarketValues.forEach((pmv, index) => {
      const key = `${pmv.date}|${pmv.market_value}`;

      const duplicateIndex = seen.get(key);

      if (duplicateIndex !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: [index, "market_value"],
          message: "Player market value combination must be unique",
        });
      } else {
        seen.set(key, index);
      }
    });
  });

export const playerMarketValuesQuerySchema = z.object({
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  sortBy: playerMarketValueSortBySchema.default("date"),
  sortOrder: sortOrderSchema.default("asc"),
});
