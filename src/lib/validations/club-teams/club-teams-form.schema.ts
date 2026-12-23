import { z } from "zod";
import { upsertClubTeamsSchema } from "./club-teams.schema";

export const clubTeamFormSchema = z.object({
  clubTeams: upsertClubTeamsSchema,
});

export type ClubTeamFormValues = z.infer<typeof clubTeamFormSchema>;
