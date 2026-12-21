import { ENTITY_CONFIG } from "@/config/entities";
import {
  DbPlayerMarketValueDetailRow,
  DbPlayerMarketValueListRpcRow,
  PlayerMarketValueEditResponse,
  PlayerMarketValueFilter,
  PlayerMarketValueListItem,
  UpsertPlayerMarketValueInput,
} from "@/types/player-market-value";
import { createClient } from "@/utils/supabase/server";
import {
  mapPlayerMarketValueEditResponse,
  mapPlayerMarketValueListItem,
} from "../player-market-values/mapper";

const getTable = () => {
  return ENTITY_CONFIG["playerMarketValue"]["table"];
};

async function getSupabase() {
  return createClient();
}

export async function getPlayerMarketValuesRepo(
  playerId: string,
  params: PlayerMarketValueFilter,
): Promise<PlayerMarketValueListItem[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_player_market_values", {
    p_player_id: playerId,
    p_sort_by: params.sortBy,
    p_sort_order: params.sortOrder,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbPlayerMarketValueListRpcRow[];

  return rows.map(mapPlayerMarketValueListItem);
}

function getPlayerDetailBaseQuery() {
  return `
    id,
    date,
    market_value
  `;
}

/**
 *
 * @param playerId
 * @returns PlayerMarketValueEditResponse[]
 */
export async function getPlayerMarketValueEditRepo(
  playerId: string,
): Promise<PlayerMarketValueEditResponse[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select(getPlayerDetailBaseQuery())
    .eq("player_id", playerId)
    .overrideTypes<DbPlayerMarketValueDetailRow[]>();

  if (error) throw error;
  if (!data) return [];

  return data.map(mapPlayerMarketValueEditResponse);
}

/**
 *
 * @param playerId
 * @param playerMarketValues
 */
export async function upsertPlayerMarketValuesRepo(
  playerId: string,
  playerMarketValues: UpsertPlayerMarketValueInput,
): Promise<void> {
  const supabase = await getSupabase();

  const { error } = await supabase.rpc("upsert_player_market_value_trx", {
    p_player_id: playerId,
    p_market_values: playerMarketValues ?? [],
  });

  if (error) throw error;
}
