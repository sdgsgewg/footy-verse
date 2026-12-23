import {
  DbPlayerPositionListRpcRow,
  PlayerPositionResponse,
} from "@/types/player-position";
import { createClient } from "@/utils/supabase/server";
import { mapPlayerPositionResponse } from "../player-positions/mapper";

async function getSupabase() {
  return createClient();
}

export async function getPlayerPositionsRepo(
  playerId: string,
): Promise<PlayerPositionResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_player_positions", {
    p_player_id: playerId,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbPlayerPositionListRpcRow[];

  return mapPlayerPositionResponse(rows);
}
