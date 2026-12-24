import { createClient } from "@/utils/supabase/server";
import { requireEntity } from "./helpers/require-entity";
import { ENTITY_CONFIG } from "@/config/entities";
import {
  DbNationalTeamDetailRow,
  DbNationalTeamEditRow,
  DbNationalTeamListRow,
  DbNationalTeamOptionRpcRow,
  DbNationalTeamSummaryRpcRow,
  NationalTeamDetailResponse,
  NationalTeamEditResponse,
  NationalTeamListItem,
  NationalTeamLookupResponse,
  NationalTeamQuery,
  NationalTeamSummaryResponse,
  UpsertNationalTeamsInput,
} from "@/types/national-team";
import {
  mapNationalTeamDetailResponse,
  mapNationalTeamEditResponse,
  mapNationalTeamListItem,
  mapNationalTeamSummaryResponse,
} from "../national-teams/mapper";
import { createEntityActivityLog } from "./activity-logs.repo";
import { ActivityLogAction } from "@/enums/ActivityLogAction";
import { Option } from "@/types/option";
import { mapEntityOption } from "../entities/mapper";
import { STORAGE_BUCKETS } from "../storage";

async function getSupabase() {
  return createClient();
}

const getLabel = () => {
  return ENTITY_CONFIG["nationalTeam"]["label"];
};

const getTable = () => {
  return ENTITY_CONFIG["nationalTeam"]["table"];
};

function getNationalTeamsBaseQuery() {
  return `
    id,
    gender,
    age_group,
    team_type,
    created_at,

    nation:nationalities!national_teams_nation_id_fkey(
      id,
      name,
      image
    )
  `;
}

/**
 *
 * @param params
 * @returns NationalTeamListItem[]
 */
export async function getNationalTeamsRepo(
  params: NationalTeamQuery,
): Promise<NationalTeamListItem[]> {
  const supabase = await getSupabase();

  // Base Query
  let query = supabase
    .from(getTable())
    .select(getNationalTeamsBaseQuery())
    .order("created_at");

  // Filter
  if (params.gender) {
    query = query.eq("gender", params.gender);
  }

  if (params.ageGroup) {
    query = query.eq("age_group", params.ageGroup);
  }

  if (params.teamType) {
    query = query.eq(".team_type", params.teamType);
  }

  if (params.nationId) {
    query = query.eq("nation_id", params.nationId);
  }

  const { data, error } = await query.overrideTypes<DbNationalTeamListRow[]>();

  if (error) throw error;

  return (data ?? []).map(mapNationalTeamListItem);
}

/**
 *
 * @returns Option[]
 */
export async function getNationalTeamOptionsRepo(): Promise<Option[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_national_team_options");

  if (error) throw error;

  const rows = (data ?? []) as DbNationalTeamOptionRpcRow[];

  return rows.map((data) =>
    mapEntityOption(data, "nationality", STORAGE_BUCKETS.NATIONALITIES),
  );
}

function getNationalTeamDetailBaseQuery() {
  return `
    *,

    nation:nationalities!national_teams_nation_id_fkey(
      id,
      name,
      image,

      confederation:confederations (
        id,
        name,
        image
      )
    )
  `;
}

/**
 *
 * @param nationId
 * @returns NationalTeamEditResponse[]
 */
export async function getNationalTeamEditRepo(
  nationId: string,
): Promise<NationalTeamEditResponse[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select("id, gender, age_group, team_type")
    .eq("nation_id", nationId)
    .overrideTypes<DbNationalTeamEditRow[]>();

  if (error) throw error;
  if (!data) return [];

  return data.map(mapNationalTeamEditResponse);
}

/**
 *
 * @param id
 * @returns NationalTeamDetailResponse | null
 */
export async function getNationalTeamDetailRepo(
  id: string,
): Promise<NationalTeamDetailResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getTable())
    .select(getNationalTeamDetailBaseQuery())
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<DbNationalTeamDetailRow>();

  if (error) throw error;
  if (!data) return null;

  return mapNationalTeamDetailResponse(data);
}

/**
 *
 * @param id
 * @returns NationalTeamSummaryResponse | null
 */
export async function getNationalTeamSummaryRepo(
  id: string,
): Promise<NationalTeamSummaryResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_national_team_summary", {
    p_national_team_id: id,
  });

  if (error) throw error;

  if (!data) return null;

  const row = data[0] as DbNationalTeamSummaryRpcRow;

  return mapNationalTeamSummaryResponse(row);
}

/**
 *
 * @param id
 * @returns NationalTeamLookupResponse
 */
export async function getNationalTeamLookupRepo(
  id: string,
): Promise<NationalTeamLookupResponse | null> {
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
 * @param nationId
 * @param nationalTeams
 */
export async function upsertNationalTeamsRepo(
  nationId: string,
  nationalTeams: UpsertNationalTeamsInput,
): Promise<void> {
  const supabase = await getSupabase();

  const { error } = await supabase.rpc("upsert_national_teams_trx", {
    p_nation_id: nationId,
    p_national_teams: nationalTeams ?? [],
  });

  if (error) throw error;
}

/**
 *
 * @param teamId
 */
export async function deleteNationalTeamRepo(teamId: string): Promise<void> {
  const supabase = await getSupabase();

  const nationalTeam = await requireEntity(
    getNationalTeamDetailRepo,
    teamId,
    getLabel(),
  );

  const { error } = await supabase.from(getTable()).delete().eq("id", teamId);

  if (error) throw error;

  await createEntityActivityLog({
    action: ActivityLogAction.DELETE,
    entity: "nationalTeam",
    entityId: teamId,
    name: nationalTeam.name,
  });
}
