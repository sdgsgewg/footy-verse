import { DbClubRow } from "../club/query";
import { DbPlayerClubTeamCareerWithPlayerCareerRow } from "../player-club-team-career";
import { ClubTeam } from "./database";

// Supabase Query Result

// Club Team List

export type DbClubTeamListRow = Pick<
  ClubTeam,
  "id" | "club_id" | "squad_type" | "age_group" | "created_at"
> & {
  club: DbClubRow;
};

// Club Team Option

export interface DbClubTeamOptionRpcRow {
  id: string;
  image: string | null;
  name: string;
}

// Club Team Edit

export type DbClubTeamEditRow = Pick<
  ClubTeam,
  "id" | "squad_type" | "age_group"
>;

// Club Team Detail

export type DbClubTeamDetailRow = ClubTeam & {
  club: DbClubRow;
  player_club_team_careers: DbPlayerClubTeamCareerWithPlayerCareerRow[];
};

export interface DbClubTeamDetailRpcRow {
  id: string;
  image_url: string | null;
  name: string;
  squad_type: string;
  age_group: string | null;
  squad_size: number;
  average_age: number | null;
  foreigners_amount: number;
  foreigners_percentage: number;
  senior_national_team_players: number;
  total_market_value: number;
}

// Club Team Summary

export interface DbClubTeamSummaryRpcRow {
  id: string;
  image: string | null;
  name: string;
  squad_type: string;
  age_group: string | null;
  squad_size: number;
  average_age: number | null;
  foreigners_amount: number;
  foreigners_percentage: number;
  senior_national_team_players: number;
  total_market_value: number;
}

// Helpers

export type DbClubTeamRow = Pick<
  ClubTeam,
  "id" | "squad_type" | "age_group"
> & {
  club: DbClubRow;
};
