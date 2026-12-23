import { createClient } from "@/utils/supabase/server";
import {
  mapGroupedPlayers,
  mapPlayerDetailResponse,
  mapPlayerEditResponse,
  mapPlayerListItem,
  mapPlayerProfileResponse,
  mapPlayerSummaryResponse,
} from "../players/mapper";
import { ENTITY_CONFIG } from "@/config/entities";
import { requireEntity } from "./helpers/require-entity";
import { createSlugCandidate, slugify } from "@/lib/utils/slug";
import {
  DbPlayerDetailRow,
  GroupedPlayerFilter,
  GroupedPlayerListItem,
  PlayerCreateInput,
  PlayerDetailResponse,
  PlayerDuplicateCandidate,
  PlayerEditResponse,
  PlayerFilter,
  PlayerListResponse,
  PlayerLookupResponse,
  PlayerNationalityCreateInput,
  PlayerPositionCreateInput,
  PlayerSummaryResponse,
  DbPlayerSummaryRpcRow,
  PlayerUpdateInput,
  DbPlayerListRpcRow,
  DbGroupedPlayerListRpcRow,
  PlayerProfileResponse,
  DbPlayerProfileRpcRow,
} from "@/types/player";
import { createPaginatedResponse } from "../pagination";
import { createEntityActivityLog } from "./activity-logs.repo";
import { ActivityLogAction } from "@/enums/ActivityLogAction";
import { getChangedFields } from "./helpers/get-changed-field";
import { SearchResult } from "@/types/search";
import { DbEntitySearchRow } from "@/types/entity";
import { mapEntitySearchResult } from "../entities/mapper";
import { isUniqueViolation } from "../utils/supabase-error";

async function getSupabase() {
  return createClient();
}

const getPlayerLabel = () => {
  return ENTITY_CONFIG["player"]["label"];
};

const getPlayerTable = () => {
  return ENTITY_CONFIG["player"]["table"];
};

const getPlayerPositionTable = () => {
  return ENTITY_CONFIG["playerPosition"]["table"];
};

const getPlayerNationalityTable = () => {
  return ENTITY_CONFIG["playerNationality"]["table"];
};

/**
 *
 * @param params
 * @returns PlayerListResponse
 */
export async function getPlayersRepo(
  params: PlayerFilter,
): Promise<PlayerListResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_players", {
    p_search: params.search || null,
    p_nation_id: params.nationId ?? null,
    p_club_team_id: params.clubTeamId ?? null,
    p_position_id: params.positionId ?? null,
    p_sort_by: params.sortBy,
    p_sort_order: params.sortOrder,
    p_page: params.page,
    p_limit: params.limit,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbPlayerListRpcRow[];
  const count = rows[0]?.total_count ?? 0;

  return createPaginatedResponse({
    items: rows.map(mapPlayerListItem),
    count,
    page: params.page,
    limit: params.limit,
  });
}

/**
 *
 * @param params
 * @returns GroupedPlayerListItem[]
 */
export async function getGroupedPlayersRepo(
  params: GroupedPlayerFilter,
): Promise<GroupedPlayerListItem[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_grouped_players", {
    p_search: params.search || null,
    p_position_id: params.positionId ?? null,
    p_nation_id: params.nationId ?? null,
    p_club_team_id: params.clubTeamId ?? null,
    p_national_team_id: params.nationalTeamId ?? null,
    p_sort_by: params.sortBy,
    p_sort_order: params.sortOrder,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbGroupedPlayerListRpcRow[];

  if (rows.length === 0) {
    return [];
  }

  return mapGroupedPlayers(rows);
}

/**
 *
 * @param search
 * @param limit
 * @returns SearchResult[]
 */
export async function searchPlayersRepo(
  search: string,
  limit = 5,
): Promise<SearchResult[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getPlayerTable())
    .select(
      `
      id,
      name:short_name,
      slug,
      image
    `,
    )
    .ilike("short_name", `%${search}%`)
    .order("short_name", {
      ascending: true,
    })
    .limit(limit)
    .overrideTypes<DbEntitySearchRow[]>();

  if (error) throw error;

  if (!data || data.length === 0) return [];

  return data.map((data) =>
    mapEntitySearchResult(
      data,
      "player",
      ENTITY_CONFIG["player"]["storageBucket"],
    ),
  );
}

function getPlayerDetailBaseQuery() {
  return `
    *,

    player_positions (
      display_order,
      position_id,

      position:positions!player_positions_position_id_fkey (
        id,
        name,
        display_order,

        category:position_categories (
          id,
          name,
          display_order
        )
      )
    ),

    player_nationalities (
      display_order,
      nation_id,

      nationality:nationalities!player_nationalities_nationality_id_fkey (
        id,
        name,
        image
      )
    ),

    player_careers (
      id,
      joined_at,
      left_at,
      career_type,
  
      player_shirt_numbers (
        id,
        shirt_number,
        start_date,
        end_date
      ),

      player_club_team_career:player_club_team_careers (
        id,
        club_team_id,
  
        club_team:club_teams!player_club_team_careers_club_team_id_fkey (
          id,
          squad_type,
          age_group,
  
          club:clubs!club_teams_club_id_fkey (
            id,
            short_name,
            image
          )
        ),
  
        player_contracts:player_contracts!player_contracts_player_club_team_career_id_fkey (
          contract_start,
          contract_end
        ),

        player_transfer:player_transfers!player_transfers_player_club_team_career_id_fkey (
          id,
          transfer_type
        )
      ),
  
      player_national_team_career:player_national_team_careers (
        id,
        national_team_id,
  
        national_team:national_teams!player_national_team_careers_national_team_id_fkey (
          id,
          gender,
          age_group,
          team_type,
  
          nation:nationalities!national_teams_nation_id_fkey (
            id,
            name,
            image
          )
        )
      )
    )
  `;
}

/**
 *
 * @param id
 * @returns PlayerEditResponse | null
 */
export async function getPlayerEditRepo(
  id: string,
): Promise<PlayerEditResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getPlayerTable())
    .select(getPlayerDetailBaseQuery())
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<DbPlayerDetailRow>();

  if (error) throw error;
  if (!data) return null;

  return mapPlayerEditResponse(data);
}

/**
 *
 * @param id
 * @returns PlayerDetailResponse | null
 */
export async function getPlayerDetailRepo(
  id: string,
): Promise<PlayerDetailResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getPlayerTable())
    .select(getPlayerDetailBaseQuery())
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<DbPlayerDetailRow>();

  if (error) throw error;
  if (!data) return null;

  return mapPlayerDetailResponse(data);
}

/**
 *
 * @param id
 * @returns PlayerSummaryResponse | null
 */
export async function getPlayerSummaryRepo(
  id: string,
): Promise<PlayerSummaryResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_player_summary", {
    p_player_id: id,
  });

  if (error) throw error;

  if (!data) return null;

  const row = data[0] as DbPlayerSummaryRpcRow;

  return mapPlayerSummaryResponse(row);
}

/**
 *
 * @param id
 * @returns PlayerProfileResponse | null
 */
export async function getPlayerProfileRepo(
  id: string,
): Promise<PlayerProfileResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_player_profile", {
    p_player_id: id,
  });

  if (error) throw error;

  if (!data) return null;

  const row = data[0] as DbPlayerProfileRpcRow;

  return mapPlayerProfileResponse(row);
}

/**
 *
 * @param slug
 * @returns PlayerLookupResponse
 */
export async function getPlayerLookupRepo(
  slug: string,
): Promise<PlayerLookupResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getPlayerTable())
    .select(`id, slug`)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return data;
}

/**
 *
 * @param playerId
 * @param playerPositions
 */
async function insertPlayerPositions(
  playerId: string,
  playerPositions: PlayerPositionCreateInput[],
) {
  const supabase = await getSupabase();

  const playerPositionInserts = playerPositions.map((pp, index) => ({
    player_id: playerId,
    position_id: pp.position_id,
    display_order: pp.display_order ?? index + 1,
  }));

  const { error: playerPositionError } = await supabase
    .from(getPlayerPositionTable())
    .insert(playerPositionInserts);
  if (playerPositionError) throw playerPositionError;
}

async function insertPlayerNationalities(
  playerId: string,
  playerNationalities: PlayerNationalityCreateInput[],
) {
  const supabase = await getSupabase();

  const playerNationalityInserts = playerNationalities.map((pn, index) => ({
    player_id: playerId,
    nation_id: pn.nation_id,
    display_order: pn.display_order ?? index + 1,
  }));

  const { error: playerNationalityError } = await supabase
    .from(getPlayerNationalityTable())
    .insert(playerNationalityInserts);
  if (playerNationalityError) throw playerNationalityError;
}

export async function findPlayerDuplicateCandidatesRepo({
  fullName,
  shortName,
  dob,
  excludeId,
}: {
  fullName: string;
  shortName: string;
  dob: string;
  excludeId?: string;
}): Promise<PlayerDuplicateCandidate[]> {
  const supabase = await getSupabase();

  let query = supabase
    .from(getPlayerTable())
    .select(
      `
      id,
      full_name,
      short_name,
      dob,
      player_positions (
        position_id
      ),
      player_nationalities (
        nation_id
      )
    `,
    )
    .eq("full_name", fullName)
    .eq("short_name", shortName)
    .eq("dob", dob);

  if (excludeId) {
    query = query.neq("id", excludeId);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return data ?? [];
}

/**
 *
 * @param player
 * @returns PlayerEditResponse
 */
export async function createPlayerRepo(
  player: PlayerCreateInput,
): Promise<PlayerEditResponse> {
  const supabase = await getSupabase();

  const { positions, nationalities, ...rest } = player;

  const baseSlug = slugify(player.short_name ?? "");

  let insertedPlayer: { id: string } | null = null;

  for (let attempt = 0; attempt < 100; attempt++) {
    const slug = createSlugCandidate(baseSlug, attempt);

    const { data, error } = await supabase
      .from(getPlayerTable())
      .insert({
        ...rest,
        slug,
      })
      .select("id")
      .single();

    if (!error) {
      insertedPlayer = data;
      break;
    }

    if (isUniqueViolation(error, "players_slug_unique")) {
      continue;
    }

    throw error;
  }

  if (!insertedPlayer) {
    throw new Error("Failed to create player with a unique slug.");
  }

  await insertPlayerPositions(insertedPlayer.id, positions);

  await insertPlayerNationalities(insertedPlayer.id, nationalities);

  const result = await getPlayerEditRepo(insertedPlayer.id);

  if (!result) {
    throw new Error("Failed to retrieve created player");
  }

  await createEntityActivityLog({
    action: ActivityLogAction.CREATE,
    entity: "player",
    entityId: result.id,
    name: result.shortName,
  });

  return result;
}

/**
 *
 * @param id
 * @param player
 * @returns PlayerEditResponse
 */
export async function updatePlayerRepo(
  id: string,
  player: PlayerUpdateInput,
): Promise<PlayerEditResponse> {
  const supabase = await getSupabase();

  const oldPlayer = await requireEntity(
    getPlayerEditRepo,
    id,
    getPlayerLabel(),
  );

  const { positions, nationalities, ...rest } = player;

  const shortNameChanged = oldPlayer.shortName !== player.short_name;

  const baseSlug = slugify(player.short_name);

  let updated = false;

  for (let attempt = 0; attempt < 100; attempt++) {
    const slug = shortNameChanged
      ? createSlugCandidate(baseSlug, attempt)
      : oldPlayer.slug;

    const { error: playerError } = await supabase
      .from(getPlayerTable())
      .update({
        ...rest,
        slug,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (!playerError) {
      updated = true;
      break;
    }

    if (
      shortNameChanged &&
      isUniqueViolation(playerError, "players_slug_unique")
    ) {
      continue;
    }

    throw playerError;
  }

  if (!updated) {
    throw new Error("Failed to update player with a unique slug.");
  }

  // Positions
  const { error: deletePosError } = await supabase
    .from(getPlayerPositionTable())
    .delete()
    .eq("player_id", id);

  if (deletePosError) {
    throw deletePosError;
  }

  await insertPlayerPositions(id, positions);

  // Nationalities
  const { error: deleteNationalityError } = await supabase
    .from(getPlayerNationalityTable())
    .delete()
    .eq("player_id", id);

  if (deleteNationalityError) {
    throw deleteNationalityError;
  }

  await insertPlayerNationalities(id, nationalities);

  const result = await getPlayerEditRepo(id);

  if (!result) {
    throw new Error("Failed to retrieve updated player");
  }

  const changes = getChangedFields(oldPlayer, result, [
    "fullName",
    "shortName",
    "image",
    "dob",
    "pob",
    "preferredFoot",
    "height",
    "weight",
    "positions",
    "nationalities",
  ] as const);

  await createEntityActivityLog({
    action: ActivityLogAction.UPDATE,
    entity: "player",
    entityId: result.id,
    name: result.shortName,
    metadata: {
      changes,
    },
  });

  return result;
}

/**
 *
 * @param id
 */
export async function deletePlayerRepo(id: string): Promise<void> {
  const supabase = await getSupabase();

  const player = await requireEntity(getPlayerEditRepo, id, getPlayerLabel());

  const { error: deletePosError } = await supabase
    .from(getPlayerPositionTable())
    .delete()
    .eq("player_id", id);
  if (deletePosError) throw deletePosError;

  const { error: deleteNatError } = await supabase
    .from(getPlayerNationalityTable())
    .delete()
    .eq("player_id", id);
  if (deleteNatError) throw deleteNatError;

  const { error: deletePlayerError } = await supabase
    .from(getPlayerTable())
    .delete()
    .eq("id", id);

  if (deletePlayerError) throw deletePlayerError;

  await createEntityActivityLog({
    action: ActivityLogAction.DELETE,
    entity: "player",
    entityId: id,
    name: player.shortName,
  });
}
