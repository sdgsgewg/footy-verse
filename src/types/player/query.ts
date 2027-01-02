import { Player } from "./database";
import { DbPlayerPositionRow, PlayerPosition } from "../player-position";
import {
  DbPlayerNationalityRow,
  PlayerNationality,
} from "../player-nationality";
import { PlayerClubTeamCareer } from "../player-club-team-career";
import { DbClubTeamRow } from "../club-team";
import { PlayerContract, PlayerContractSummary } from "../player-contract";
import { PlayerCareer } from "../player-career";
import {
  DbPlayerShirtNumberRow,
  PlayerShirtNumber,
} from "../player-shirt-number";
import { PlayerNationalTeamCareer } from "../player-national-team-career";
import { DbNationalTeamRow } from "../national-team";
import { PlayerTransfer } from "../player-transfer";
import { PlayerMarketValue } from "../player-market-value";

// Supabase query result

// Player List

export type DbPlayerListRow = Pick<
  Player,
  "id" | "image" | "short_name" | "slug" | "dob" | "market_value"
> & {
  player_positions: DbPlayerPositionRow[];
  player_nationalities: DbPlayerNationalityRow[];
  player_careers: DbPlayerCareerRow[];
};

export type DbPlayerListQueryRow = DbPlayerListRow & {
  club_team_filter?: unknown[];
  national_team_filter?: unknown[];
};

export interface DbPlayerListRpcRow {
  id: string;

  club_team_shirt_number: number | null;
  national_team_shirt_number: number | null;

  image: string | null;
  short_name: string;
  slug: string;

  main_position_id: string;
  main_position_name: string;
  main_position_display_order: number;

  position_category_id: string;
  position_category_name: string;
  position_category_display_order: number;

  dob: string;

  current_club_team_image: string | null;
  current_club_team_name: string | null;

  current_nationality_image: string;
  current_nationality_name: string;

  market_value: number;

  total_count: number;
}

export interface DbGroupedPlayerListRpcRow extends Omit<
  DbPlayerListRpcRow,
  "total_count"
> {
  main_position_id: string;
  main_position_display_order: number;
  position_category_id: string;
  position_category_name: string;
  position_category_display_order: number;
}

// Player Detail

type DbPlayerTransferRow = Pick<PlayerTransfer, "id" | "transfer_type">;

export type DbPlayerClubTeamCareerRow = Pick<
  PlayerClubTeamCareer,
  "id" | "club_team_id"
> & {
  club_team: DbClubTeamRow;
  player_contracts: PlayerContractSummary[];
  player_transfer: DbPlayerTransferRow;
};

export type DbPlayerNationalTeamCareerRow = Pick<
  PlayerNationalTeamCareer,
  "id" | "national_team_id"
> & {
  national_team: DbNationalTeamRow;
};

export type DbPlayerCareerRow = Pick<
  PlayerCareer,
  "id" | "joined_at" | "left_at" | "career_type"
> & {
  player_shirt_numbers: DbPlayerShirtNumberRow[];
  player_club_team_career: DbPlayerClubTeamCareerRow | null;
  player_national_team_career: DbPlayerNationalTeamCareerRow | null;
};

export type DbPlayerEditRpcResponse = Pick<
  Player,
  | "id"
  | "image"
  | "full_name"
  | "short_name"
  | "slug"
  | "dob"
  | "pob"
  | "height"
  | "weight"
  | "preferred_foot"
> & {
  positions: Pick<PlayerPosition, "id" | "position_id" | "display_order">[];

  nationalities: Pick<
    PlayerNationality,
    "id" | "nation_id" | "display_order"
  >[];

  market_values: Pick<PlayerMarketValue, "id" | "date" | "market_value">[];

  club_team_careers: {
    id: PlayerClubTeamCareer["id"];
    player_career_id: PlayerClubTeamCareer["player_career_id"];
    club_team_id: PlayerClubTeamCareer["club_team_id"];

    career: Pick<PlayerCareer, "id" | "joined_at" | "left_at">;

    transfer: Pick<
      PlayerTransfer,
      | "id"
      | "from_club_team_id"
      | "to_club_team_id"
      | "transfer_type"
      | "transfer_fee"
      | "transfer_date"
    >;

    contracts: Pick<
      PlayerContract,
      "id" | "contract_start" | "contract_end" | "gross_salary" | "net_salary"
    >[];

    shirt_numbers: Pick<
      PlayerShirtNumber,
      "id" | "shirt_number" | "start_date" | "end_date"
    >[];
  }[];

  national_team_careers: {
    id: PlayerNationalTeamCareer["id"];
    player_career_id: PlayerNationalTeamCareer["player_career_id"];
    national_team_id: PlayerNationalTeamCareer["national_team_id"];

    career: Pick<PlayerCareer, "id" | "joined_at" | "left_at">;

    shirt_numbers: Pick<
      PlayerShirtNumber,
      "id" | "shirt_number" | "start_date" | "end_date"
    >[];
  }[];
};

export type DbPlayerDetailRow = Player & {
  player_positions: DbPlayerPositionRow[];
  player_nationalities: DbPlayerNationalityRow[];
  player_careers: DbPlayerCareerRow[];
};

export interface DbPlayerSummaryRpcRow {
  club_team_shirt_number: number | null;
  national_team_shirt_number: number | null;

  image: string | null;
  short_name: string;

  dob: string;
  pob: string;

  current_nationality_image: string;
  current_nationality_name: string;

  height: number;
  main_position: string;

  market_value: number;

  current_club_team_image: string | null;
  current_club_team_name: string | null;

  current_national_team_image: string | null;
  current_national_team_name: string | null;

  joined_at: string | null;
  contract_end: string | null;
}

export interface DbPlayerProfileRpcRow {
  full_name: string;
  dob: string;
  pob: string;
  height: number;
  weight: number;
  main_position: string;
  preferred_foot: string;
  current_club_team_image: string | null;
  current_club_team_name: string | null;
  market_value: number;
  joined_at: string | null;
  contract_expires: string | null;
  last_contract_extension: string | null;
}

// Helper

export interface PlayerDuplicateCandidate {
  id: string;
  full_name: string;
  short_name: string;
  dob: string;
  player_positions: {
    position_id: string;
  }[];
  player_nationalities: {
    nation_id: string;
  }[];
}

// National Team

export type DbPlayerRow = Pick<Player, "id" | "market_value">;
