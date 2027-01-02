import { z } from "zod";
import { playerPositionMutationSchema } from "../player-positions.schema";
import { idSchema, nullableIdSchema } from "../primitives.schema";
import { playerSortBySchema, prefFootSchema } from "../enums.schema";
import { playerNationalityMutationSchema } from "../player-nationalities.schema";
import {
  baseQuerySchema,
  listQuerySchema,
  sortingQuerySchema,
} from "../query.schema";
import { imageUrlSchema } from "../primitives.schema";
import { playerMarketValueMutationSchema } from "../player-market-values/player-market-values.schema";
import { playerClubTeamCareerMutationSchema } from "../player-club-team-careers.schema";
import { playerNationalTeamCareerMutationSchema } from "../player-national-team-careers/player-national-team-careers.schema";

export const playerMutationSchema = z.object({
  id: nullableIdSchema,
  image: imageUrlSchema,
  full_name: z.string().min(1).max(255),
  short_name: z.string().min(1).max(255),
  dob: z.string().min(1),
  pob: z.string().min(1).max(255),
  preferred_foot: z.union([prefFootSchema, z.literal("")]),
  height: z.number().positive().min(100).max(250),
  weight: z.number().positive(),
  positions: playerPositionMutationSchema.array(),
  nationalities: playerNationalityMutationSchema.array(),
  market_values: playerMarketValueMutationSchema.array().optional(),
  club_team_careers: playerClubTeamCareerMutationSchema.array().optional(),
  national_team_careers: playerNationalTeamCareerMutationSchema
    .array()
    .optional(),
});

export const upsertPlayerSchema = playerMutationSchema;

export const playersQuerySchema = listQuerySchema.extend({
  nationId: idSchema.optional(),

  clubTeamId: idSchema.optional(),

  positionId: idSchema.optional(),

  sortBy: playerSortBySchema.default("shortName"),
});

export const groupedPlayersQuerySchema = baseQuerySchema
  .merge(sortingQuerySchema)
  .extend({
    positionId: z.string().optional(),
    nationId: z.string().optional(),

    clubTeamId: z.string().optional(),
    nationalTeamId: z.string().optional(),

    sortBy: playerSortBySchema.default("shortName"),
  });
