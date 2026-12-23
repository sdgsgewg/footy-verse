import {
  createNationalTeamSchema,
  nationalTeamsQuerySchema,
  upsertNationalTeamsSchema,
} from "@/lib/validations/national-teams/national-teams.schema";
import z from "zod";

// Repo Request (from zod)

/**
 * Input dari client (dari URL / API route)
 */
export type NationalTeamQuery = Partial<
  z.input<typeof nationalTeamsQuerySchema>
>;

/**
 * Khusus dipakai setelah parse, termasuk state React
 */
export type NationalTeamFilter = z.infer<typeof nationalTeamsQuerySchema>;

export type NationalTeamCreateInput = z.infer<typeof createNationalTeamSchema>;

// Mutation
export type UpsertNationalTeamsInput = z.infer<
  typeof upsertNationalTeamsSchema
>;
