import { z } from "zod";
import { idSchema } from "./primitives.schema";

export const playerContractMutationSchema = z.object({
  contract_start: z.string(),
  contract_end: z.string(),
  salary: z.number().nonnegative().min(0).nullable().optional(),
});

export const playerContractSchema = playerContractMutationSchema.safeExtend({
  id: idSchema,
  player_club_team_career_id: idSchema,
  created_at: z.string(),
  updated_at: z.string().nullable(),
});

export const playerContractsSchema = z.array(playerContractSchema);
