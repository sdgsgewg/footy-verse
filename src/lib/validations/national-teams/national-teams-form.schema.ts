import { z } from "zod";
import { upsertNationalTeamsSchema } from "./national-teams.schema";

export const nationalTeamFormSchema = z.object({
  nationalTeams: upsertNationalTeamsSchema,
});

export type NationalTeamFormValues = z.infer<typeof nationalTeamFormSchema>;
