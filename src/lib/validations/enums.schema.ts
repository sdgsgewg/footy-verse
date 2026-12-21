import { AgeGroup } from "@/enums/AgeGroup";
import { CareerType } from "@/enums/CareerType";
import { CompetitionSquadPlayerStatus } from "@/enums/CompetitionSquadPlayerStatus";
import { Gender } from "@/enums/Gender";
import { ParticipantType } from "@/enums/ParticipantType";
import { PreferredFoot } from "@/enums/PreferredFoot";
import { RegionType } from "@/enums/RegionType";
import { SquadType } from "@/enums/SquadType";
import { NationalTeamType } from "@/enums/NationalTeamType";
import { TransferType } from "@/enums/TransferType";
import z from "zod";
import { ActivityLogAction } from "@/enums/ActivityLogAction";

// Shared

export const genderSchema = z.enum(Gender);

// Club

export const clubSortBySchema = z.enum(["shortName"]);

// Club Team

export const squadTypeSchema = z.enum(SquadType);

// Nationality

export const nationalitySortBySchema = z.enum(["name", "fifaCode"]);

// Both Club and National Team

export const nationalTeamTypeSchema = z.enum(NationalTeamType);

export const ageGroupSchema = z.enum(AgeGroup);

// Position Related

// Position Category

export const positionCategorySortBySchema = z.enum(["name", "created_at"]);

// Position

export const positionSortBySchema = z.enum(["name", "created_at"]);

//Player

export const playerSortBySchema = z.enum(["shortName", "dob", "marketValue"]);

export const prefFootSchema = z.enum(PreferredFoot);

// Player Market Value

export const playerMarketValueSortBySchema = z.enum(["date", "market_value"]);

// Player Career

export const careerTypeSchema = z.enum(CareerType);

// Player Shirt Number

export const playerShirtNumberSortBySchema = z.enum(["start_date", "end_date"]);

// Player Club Career

export const transferTypeSchema = z.enum(TransferType);

// Player Transfer

export const playerTransferSortBySchema = z.enum([
  "transfer_fee",
  "transfer_date",
]);

// Player National Team Career

// Season

export const seasonSortBySchema = z.enum(["name", "created_at"]);

// Region

export const regionTypeSchema = z.enum([
  RegionType.CONTINENT,
  RegionType.SUBREGION,
  "",
]);

export const regionSortBySchema = z.enum(["name", "created_at"]);

// Confederation

export const confederationSortBySchema = z.enum(["name", "created_at"]);

// Competition Related

// Competition Category

export const competitionCategorySortBySchema = z.enum(["name", "created_at"]);

// Competition Scope

export const competitionScopeSortBySchema = z.enum(["name", "created_at"]);

// Competition

export const participantTypeSchema = z.enum(ParticipantType);

export const competitionSortBySchema = z.enum(["name", "created_at"]);

export const competitionSeasonSortBySchema = z.enum(["name", "created_at"]);

// Competition Squad Player

export const competitionSquadPlayerStatusSchema = z.enum(
  CompetitionSquadPlayerStatus,
);

// Activity Log

export const activityLogActionSchema = z.enum(ActivityLogAction);

export const activityLogSortBySchema = z.enum(["created_at"]);

// Filter, Sort, Pagination
export const sortOrderSchema = z.enum(["asc", "desc"]);
