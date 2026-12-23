import {
  DbPlayerNationalityListRpcRow,
  PlayerNationalityListItem,
} from "@/types/player-nationality";
import { createClient } from "@/utils/supabase/server";
import { mapPlayerNationalityListItem } from "../player-nationalities/mapper";

async function getSupabase() {
  return createClient();
}

export async function getPlayerNationalitiesRepo(
  playerId: string,
): Promise<PlayerNationalityListItem[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_player_nationalities", {
    p_player_id: playerId,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbPlayerNationalityListRpcRow[];

  return rows.map(mapPlayerNationalityListItem);
}
