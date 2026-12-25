import { z } from "zod";
import { idSchema } from "../primitives.schema";
import {
  ageGroupSchema,
  genderSchema,
  nationalTeamTypeSchema,
} from "../enums.schema";

export const nationalTeamMutationSchema = z.object({
  id: idSchema.optional().nullable(),
  gender: z.union([genderSchema, z.literal("")]).nullable(),
  age_group: z.union([ageGroupSchema, z.literal("")]).nullable(),
  team_type: z.union([nationalTeamTypeSchema, z.literal("")]).nullable(),
});

export const createNationalTeamSchema = nationalTeamMutationSchema.safeExtend({
  nation_id: idSchema,
});

export const upsertNationalTeamsSchema = nationalTeamMutationSchema
  .array()
  .min(1)
  .superRefine((nationalTeams, ctx) => {
    const seen = new Map<string, number>();

    nationalTeams.forEach((team, index) => {
      const key = `${team.gender}|${team.age_group}|${team.team_type}`;

      const duplicateIndex = seen.get(key);

      if (duplicateIndex !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: [index, "team_type"],
          message: "National team combination must be unique",
        });
      } else {
        seen.set(key, index);
      }
    });
  });

export const nationalTeamsQuerySchema = z.object({
  gender: genderSchema.optional(),

  ageGroup: ageGroupSchema.optional(),

  teamType: nationalTeamTypeSchema.optional(),

  nationId: idSchema.optional(),
});
