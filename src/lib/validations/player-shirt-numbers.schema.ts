import { nullableDate } from "@/lib/validations/helpers";
import { z } from "zod";
import { nullableIdSchema } from "./primitives.schema";
import { playerShirtNumberSortBySchema, sortOrderSchema } from "./enums.schema";

export const playerShirtNumberMutationSchema = z
  .object({
    id: nullableIdSchema,
    shirt_number: z.number().positive().min(1).max(99).nullable(),
    start_date: z.string().min(1),
    end_date: nullableDate.optional(),
  })
  .refine(({ start_date, end_date }) => !end_date || start_date <= end_date, {
    message: "Start date must be less than or equal to end date",
    path: ["start_date"],
  });

export const playerShirtNumbersQuerySchema = z.object({
  startDate: z.string().trim().optional(),
  endDate: z.string().trim().optional(),
  sortBy: playerShirtNumberSortBySchema.default("start_date"),
  sortOrder: sortOrderSchema.default("desc"),
});
