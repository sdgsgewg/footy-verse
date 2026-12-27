import {
  DbNationalityWithConfederationRow,
  NationalitySummary,
} from "../nationality";
import { NationalTeam } from "./database";

// Supabase Query Result

// National Team List

export type DbNationalTeamListRow = Pick<
  NationalTeam,
  "id" | "gender" | "age_group" | "team_type"
> & {
  nation: NationalitySummary;
};

// National Team Option

export interface DbNationalTeamOptionRpcRow {
  id: string;
  image: string | null;
  name: string;
}

// National Team Edit

export type DbNationalTeamEditRpcRow = Pick<
  NationalTeam,
  "id" | "gender" | "age_group" | "team_type"
>;

// National Team Detail

export type DbNationalTeamDetailRow = NationalTeam & {
  nation: DbNationalityWithConfederationRow;
};

// National Team Summary

export interface DbNationalTeamSummaryRpcRow {
  id: string;
  image: string | null;
  name: string;
  gender: string;
  age_group: string;
  team_type: string;
  squad_size: number;
  average_age: number | null;
  foreigners_amount: number;
  foreigners_percentage: number;
  confederation_id: string;
  confederation_image: string | null;
  confederation_name: string;
  total_market_value: number;
}

// Helpers

export type DbNationalTeamRow = Pick<
  NationalTeam,
  "id" | "gender" | "age_group" | "team_type"
> & {
  nation: NationalitySummary;
};
