import { z } from "zod";
import { idSchema } from "../primitives.schema";
import {
  ageGroupSchema,
  genderSchema,
  nationalTeamTypeSchema,
} from "../enums.schema";

export const nationalTeamMutationSchema = z.object({
  id: idSchema.optional().nullable(),
  gender: z.union([genderSchema, z.literal("")]),
  age_group: z.union([ageGroupSchema, z.literal("")]),
  team_type: z.union([nationalTeamTypeSchema, z.literal("")]),
});

export const createNationalTeamSchema = nationalTeamMutationSchema.safeExtend({
  nation_id: idSchema,
});

export const upsertNationalTeamsSchema = nationalTeamMutationSchema
  .array()
  .min(1);

export const nationalTeamsQuerySchema = z.object({
  gender: genderSchema.optional(),

  ageGroup: ageGroupSchema.optional(),

  teamType: nationalTeamTypeSchema.optional(),

  nationId: idSchema.optional(),
});
