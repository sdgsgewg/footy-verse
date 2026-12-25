import { z } from "zod";
import { idSchema } from "../primitives.schema";
import { ageGroupSchema, genderSchema, squadTypeSchema } from "../enums.schema";
import { SquadType } from "@/enums/SquadType";

export const clubTeamMutationSchema = z
  .object({
    id: idSchema.optional().nullable(),
    gender: z.union([genderSchema, z.literal("")]).nullable(),
    squad_type: z.union([squadTypeSchema, z.literal("")]).nullable(),
    age_group: z
      .union([ageGroupSchema, z.literal("")])
      .nullable()
      .optional(),
    club_id: idSchema.optional(),
  })
  .superRefine(({ squad_type, age_group }, ctx) => {
    if (squad_type === SquadType.ACADEMY) {
      if (!age_group) {
        ctx.addIssue({
          code: "custom",
          message: "Age group is required for Academy squad",
          path: ["age_group"],
        });
      }

      return;
    }

    if (age_group) {
      ctx.addIssue({
        code: "custom",
        message: "Age group is only allowed for Academy squad",
        path: ["age_group"],
      });
    }
  });

export const createClubTeamSchema = clubTeamMutationSchema;

export const upsertClubTeamsSchema = clubTeamMutationSchema
  .array()
  .min(1)
  .superRefine((clubTeams, ctx) => {
    const seen = new Map<string, number>();

    clubTeams.forEach((team, index) => {
      const key = `${team.gender}|${team.squad_type}|${team.age_group}`;

      const duplicateIndex = seen.get(key);

      if (duplicateIndex !== undefined) {
        ctx.addIssue({
          code: "custom",
          path: [index, "age_group"],
          message: "Club team combination must be unique",
        });
      } else {
        seen.set(key, index);
      }
    });
  });

export const clubTeamsQuerySchema = z.object({
  gender: genderSchema.optional(),

  squadType: squadTypeSchema.optional(),

  ageGroup: ageGroupSchema.optional(),

  clubId: idSchema.optional(),
});
