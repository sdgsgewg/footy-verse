// Repo Request (from zod)

import { upsertPlayerClubTeamCareerSchema } from "@/lib/validations/player-club-team-careers.schema";
import z from "zod";

// Mutation
export type UpsertPlayerClubTeamCareerInput = z.infer<
  typeof upsertPlayerClubTeamCareerSchema
>;
