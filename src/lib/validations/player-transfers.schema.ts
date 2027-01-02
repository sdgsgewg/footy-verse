import { z } from "zod";
import { idSchema, nullableIdSchema } from "./primitives.schema";
import {
  playerTransferSortBySchema,
  sortOrderSchema,
  transferTypeSchema,
} from "./enums.schema";

export const playerTransferMutationSchema = z.object({
  id: nullableIdSchema,
  from_club_team_id: idSchema.nullable().optional(),
  to_club_team_id: idSchema.nullable().optional(),
  transfer_type: z.union([transferTypeSchema, z.literal("")]),
  transfer_fee: z.number().nonnegative().nullable().optional(),
  transfer_date: z.string(),
});

export const playerTransfersQuerySchema = z.object({
  transferDate: z.string().trim().optional(),
  transferFee: z.number().optional(),
  transferType: transferTypeSchema.optional(),
  sortBy: playerTransferSortBySchema.default("transfer_date"),
  sortOrder: sortOrderSchema.default("desc"),
});
