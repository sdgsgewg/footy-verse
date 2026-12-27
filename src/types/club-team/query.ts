import { DbClubRow } from "../club/query";
import { ClubTeam } from "./database";

// Supabase Query Result

// Club Team List

export type DbClubTeamListRow = Pick<
  ClubTeam,
  "id" | "club_id" | "gender" | "squad_type" | "age_group" | "created_at"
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

export type DbClubTeamEditRpcRow = Pick<
  ClubTeam,
  "id" | "gender" | "squad_type" | "age_group"
>;

// Club Team Detail

export type DbClubTeamDetailRow = ClubTeam & {
  club: DbClubRow;
};

// Club Team Summary

export interface DbClubTeamSummaryRpcRow {
  id: string;
  image: string | null;
  name: string;
  gender: string;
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
  "id" | "gender" | "squad_type" | "age_group"
> & {
  club: DbClubRow;
};
