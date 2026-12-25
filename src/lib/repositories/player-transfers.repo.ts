import { ENTITY_CONFIG } from "@/config/entities";
import {
  AllPlayerTransferListItem,
  DbAllPlayerTransferListRow,
  DbPlayerTransferListRow,
  PlayerTransferFilter,
  PlayerTransferListItem,
} from "@/types/player-transfer";
import { createClient } from "@/utils/supabase/server";
import {
  mapAllPlayerTransferListItem,
  mapPlayerTransferListItem,
} from "../player-transfers/mapper";

const getTable = () => {
  return ENTITY_CONFIG["playerTransfer"]["table"];
};

async function getSupabase() {
  return createClient();
}

function getAllPlayerTransfersBaseQuery() {
  return `
    *,

    player_club_team_career:player_club_team_careers!inner (
      player_career:player_careers!inner (
        player:players!inner (
          id,
          short_name, 
          slug,
          image
        )
      )
    ),

    from_club_team:club_teams!transfers_from_club_team_id_fkey (
      id,
      gender,
      squad_type,
      age_group,

      club:clubs!club_teams_club_id_fkey (
        id,
        short_name,
        image
      )
    ),

    to_club_team:club_teams!transfers_to_club_team_id_fkey (
      id,
      gender,
      squad_type,
      age_group,

      club:clubs!club_teams_club_id_fkey (
        id,
        short_name,
        image
      )
    )
  `;
}

export async function getAllPlayerTransfersRepo(
  params: PlayerTransferFilter,
): Promise<AllPlayerTransferListItem[]> {
  const supabase = await getSupabase();

  let query = supabase
    .from(getTable())
    .select(getAllPlayerTransfersBaseQuery());

  // Filter

  // Sort

  query = query.order(params.sortBy, {
    ascending: params.sortOrder === "asc",
  });

  // Execute

  const { data, error } =
    await query.overrideTypes<DbAllPlayerTransferListRow[]>();

  if (error) throw error;
  if (!data || data.length === 0) return [];

  return data.map(mapAllPlayerTransferListItem);
}

function getPlayerTransfersBaseQuery() {
  return `
    *,

    player_club_team_career:player_club_team_careers!inner (
      player_career:player_careers!inner (
        player_id
      )
    ),

    from_club_team:club_teams!transfers_from_club_team_id_fkey (
      id,
      gender,
      squad_type,
      age_group,

      club:clubs!club_teams_club_id_fkey (
        id,
        short_name,
        image
      )
    ),

    to_club_team:club_teams!transfers_to_club_team_id_fkey (
      id,
      gender,
      squad_type,
      age_group,

      club:clubs!club_teams_club_id_fkey (
        id,
        short_name,
        image
      )
    )
  `;
}

/**
 *
 * @param params playerId
 * @returns PlayerTransferListItem[]
 */
export async function getPlayerTransfersRepo(
  playerId: string,
  params: PlayerTransferFilter,
): Promise<PlayerTransferListItem[]> {
  const supabase = await getSupabase();

  let query = supabase.from(getTable()).select(getPlayerTransfersBaseQuery(), {
    count: "exact",
  });

  // Filter

  query = query.eq("player_club_team_career.player_career.player_id", playerId);

  // Sort

  query = query.order(params.sortBy, {
    ascending: params.sortOrder === "asc",
  });

  // Execute

  const { data, error } =
    await query.overrideTypes<DbPlayerTransferListRow[]>();

  if (error) throw error;
  if (!data || data.length === 0) return [];

  return data.map(mapPlayerTransferListItem);
}
