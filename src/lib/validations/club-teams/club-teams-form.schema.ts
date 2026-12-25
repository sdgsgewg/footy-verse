import { z } from "zod";
import { upsertClubTeamsSchema } from "./club-teams.schema";
import { SquadType } from "@/enums/SquadType";

export const clubTeamFormSchema = z
  .object({
    clubTeams: upsertClubTeamsSchema,
  })
  .superRefine(({ clubTeams }, ctx) => {
    clubTeams.forEach((team, index) => {
      if (!team.gender) {
        ctx.addIssue({
          code: "custom",
          path: ["clubTeams", index, "gender"],
          message: "Gender is required",
        });
      }

      if (!team.squad_type) {
        ctx.addIssue({
          code: "custom",
          path: ["clubTeams", index, "squad_type"],
          message: "Squad type is required",
        });
      }

      if (team.squad_type === SquadType.ACADEMY && !team.age_group) {
        ctx.addIssue({
          code: "custom",
          path: ["clubTeams", index, "age_group"],
          message: "Age group is required for Academy squad",
        });
      }
    });
  });

export type ClubTeamFormValues = z.infer<typeof clubTeamFormSchema>;
