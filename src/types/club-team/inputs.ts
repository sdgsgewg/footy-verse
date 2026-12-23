import {
  clubTeamsQuerySchema,
  createClubTeamSchema,
  upsertClubTeamsSchema,
} from "@/lib/validations/club-teams/club-teams.schema";
import z from "zod";

// Repo Request (from zod)

/**
 * Input dari client (dari URL / API route)
 */
export type ClubTeamQuery = Partial<z.input<typeof clubTeamsQuerySchema>>;

/**
 * Khusus dipakai setelah parse, termasuk state React
 */
export type ClubTeamFilter = z.infer<typeof clubTeamsQuerySchema>;

export type ClubTeamCreateInput = z.infer<typeof createClubTeamSchema>;

// Mutation

export type UpsertClubTeamsInput = z.infer<typeof upsertClubTeamsSchema>;
