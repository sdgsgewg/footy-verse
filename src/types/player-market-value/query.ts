import { PlayerMarketValue } from "./database";

// Supabase Query Result

// Player Market Value List

export interface DbPlayerMarketValueListRpcRow {
  id: string;
  date: string;
  market_value: number;
  club_team_name: string | null;
  club_team_image: string | null;
  player_age: number;
}

// Player Market Value Detail

export type DbPlayerMarketValueDetailRow = Pick<
  PlayerMarketValue,
  "id" | "date" | "market_value"
>;
