import { z } from "zod";
import { upsertNationalTeamsSchema } from "./national-teams.schema";

export const nationalTeamFormSchema = z
  .object({
    nationalTeams: upsertNationalTeamsSchema,
  })
  .superRefine(({ nationalTeams }, ctx) => {
    nationalTeams.forEach((team, index) => {
      if (!team.gender) {
        ctx.addIssue({
          code: "custom",
          path: ["nationalTeams", index, "gender"],
          message: "Gender is required",
        });
      }

      if (!team.age_group) {
        ctx.addIssue({
          code: "custom",
          path: ["nationalTeams", index, "age_group"],
          message: "Age group is required",
        });
      }

      if (!team.team_type) {
        ctx.addIssue({
          code: "custom",
          path: ["nationalTeams", index, ".team_type"],
          message: "Team type is required",
        });
      }
    });
  });

export type NationalTeamFormValues = z.infer<typeof nationalTeamFormSchema>;
