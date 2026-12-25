import { createClient } from "@/utils/supabase/server";
import { requireEntity } from "./helpers/require-entity";
import { ENTITY_CONFIG } from "@/config/entities";
import {
  ClubTeamDetailResponse,
  ClubTeamEditResponse,
  ClubTeamFilter,
  ClubTeamListItem,
  ClubTeamLookupResponse,
  ClubTeamSummaryResponse,
  DbClubTeamDetailRow,
  DbClubTeamEditRow,
  DbClubTeamListRow,
  DbClubTeamOptionRpcRow,
  DbClubTeamSummaryRpcRow,
  UpsertClubTeamsInput,
} from "@/types/club-team";
import {
  mapClubTeamDetailResponse,
  mapClubTeamEditResponse,
  mapClubTeamListItem,
  mapClubTeamSummaryResponse,
} from "../club-teams/mapper";
import { createEntityActivityLog } from "./activity-logs.repo";
import { ActivityLogAction } from "@/enums/ActivityLogAction";
import { Option } from "@/types/option";
import { mapEntityOption } from "../entities/mapper";
import { STORAGE_BUCKETS } from "../storage";

async function getSupabase() {
  return createClient();
}

const getLabel = () => {
  return ENTITY_CONFIG["clubTeam"]["label"];
};

const getTable = () => {
  return ENTITY_CONFIG["clubTeam"]["table"];
};

function getClubTeamsBaseQuery() {
  return `
    id,
    club_id,
    gender,
    squad_type,
    age_group,
    created_at,

    club:clubs!club_teams_club_id_fkey (
      id,
      short_name,
      image
    )
  `;
}

/**
 *
 * @param params
 * @returns ClubTeamListItem[]
 */
export async function getClubTeamsRepo(
  params: ClubTeamFilter,
): Promise<ClubTeamListItem[]> {
  const supabase = await getSupabase();

  // Base Query
  let query = supabase
    .from(getTable())
    .select(getClubTeamsBaseQuery())
    .order("created_at");

  // Filter
  if (params.gender) {
    query = query.eq("gender", params.gender);
  }

  if (params.squadType) {
    query = query.eq("squad_type", params.squadType);
  }

  if (params.ageGroup) {
    query = query.eq("age_group", params.ageGroup);
  }

  if (params.clubId) {
    query = query.eq("club_id", params.clubId);
  }

  const { data, error } = await query.overrideTypes<DbClubTeamListRow[]>();

  if (error) throw error;

  return (data ?? []).map(mapClubTeamListItem);
}

/**
 *
 * @returns Option[]
 */
export async function getClubTeamOptionsRepo(): Promise<Option[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_club_team_options");

  if (error) throw error;

  const rows = (data ?? []) as DbClubTeamOptionRpcRow[];

  return rows.map((data) =>
    mapEntityOption(data, "club", STORAGE_BUCKETS.CLUBS),
  );
}

/**
 *
 * @param clubId
 * @returns ClubTeamEditResponse[]
 */
export async function getClubTeamEditRepo(
  clubId: string,
): Promise<ClubTeamEditResponse[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select("id, gender, squad_type, age_group")
    .eq("club_id", clubId)
    .overrideTypes<DbClubTeamEditRow[]>();

  if (error) throw error;
  if (!data) return [];

  return data.map(mapClubTeamEditResponse);
}

function getClubTeamDetailBaseQuery() {
  return `
    *,

    club:clubs!club_teams_club_id_fkey(
      id,
      name,
      image
    )
  `;
}

/**
 *
 * @param id
 * @returns ClubTeamDetailResponse | null
 */
export async function getClubTeamDetailRepo(
  id: string,
): Promise<ClubTeamDetailResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select(getClubTeamDetailBaseQuery())
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<DbClubTeamDetailRow>();

  if (error) throw error;
  if (!data) return null;

  return mapClubTeamDetailResponse(data);
}

/**
 *
 * @param id
 * @returns ClubTeamSummaryResponse | null
 */
export async function getClubTeamSummaryRepo(
  id: string,
): Promise<ClubTeamSummaryResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_club_team_summary", {
    p_club_team_id: id,
  });

  if (error) throw error;

  if (!data) return null;

  const row = data[0] as DbClubTeamSummaryRpcRow;

  return mapClubTeamSummaryResponse(row);
}

/**
 *
 * @param id
 * @returns ClubTeamLookupResponse
 */
export async function getClubTeamLookupRepo(
  id: string,
): Promise<ClubTeamLookupResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select(`id`)
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return data;
}

/**
 *
 * @param clubId
 * @param clubTeams
 */
export async function upsertClubTeamsRepo(
  clubId: string,
  clubTeams: UpsertClubTeamsInput,
): Promise<void> {
  const supabase = await getSupabase();

  const { error } = await supabase.rpc("upsert_club_teams_trx", {
    p_club_id: clubId,
    p_club_teams: clubTeams ?? [],
  });

  if (error) throw error;
}

/**
 *
 * @param teamId
 */
export async function deleteClubTeamRepo(teamId: string): Promise<void> {
  const supabase = await getSupabase();

  const clubTeam = await requireEntity(
    getClubTeamDetailRepo,
    teamId,
    getLabel(),
  );

  const { error } = await supabase.from(getTable()).delete().eq("id", teamId);

  if (error) throw error;

  await createEntityActivityLog({
    action: ActivityLogAction.DELETE,
    entity: "clubTeam",
    entityId: teamId,
    name: clubTeam.name,
  });
}
