import { nullableDate } from "@/lib/validations/helpers";
import { z } from "zod";
import { nullableIdSchema } from "./primitives.schema";

export const playerCareerMutationSchema = z
  .object({
    id: nullableIdSchema,
    joined_at: nullableDate.optional(),
    left_at: nullableDate.optional(),
  })
  .refine(
    ({ joined_at, left_at }) => !joined_at || !left_at || joined_at <= left_at,
    {
      message: "Join date must be less than or equal to left date",
      path: ["joined_at"],
    },
  );

export const createPlayerCareerSchema = playerCareerMutationSchema;

export const updatePlayerCareerSchema = playerCareerMutationSchema;
