import { createClient } from "@/utils/supabase/server";
import { STORAGE_BUCKETS } from "../storage";
import {
  DbNationalityDetailRpcRow,
  DbNationalityEditRow,
  DbNationalityListRpcRow,
  NationalityCreateInput,
  NationalityDetailResponse,
  NationalityEditResponse,
  NationalityFilter,
  NationalityListResponse,
  NationalityLookupResponse,
  NationalityUpdateInput,
} from "@/types/nationality";
import { requireEntity } from "./helpers/require-entity";
import { ENTITY_CONFIG } from "@/config/entities";
import {
  mapNationalityDetailResponse,
  mapNationalityEditResponse,
  mapNationalityListItem,
} from "../nationalities/mapper";
import { NationalTeamCreateInput } from "@/types/national-team";
import { AgeGroup } from "@/enums/AgeGroup";
import { createPaginatedResponse } from "../pagination";
import { slugify } from "@/lib/utils/slug";
import { Option } from "@/types/option";
import { Gender } from "@/enums/Gender";
import { NationalTeamType } from "@/enums/NationalTeamType";
import { createEntityActivityLog } from "./activity-logs.repo";
import { ActivityLogAction } from "@/enums/ActivityLogAction";
import { getChangedFields } from "./helpers/get-changed-field";
import { ensureUniqueFieldsRepo } from "./helpers/uniqueness";
import { mapEntityOption, mapEntitySearchResult } from "../entities/mapper";
import { SearchResult } from "@/types/search";
import { DbEntitySearchRow } from "@/types/entity";

async function getSupabase() {
  return createClient();
}

const getNationalityLabel = () => {
  return ENTITY_CONFIG["nationality"]["label"];
};

const getNationalityTable = () => {
  return ENTITY_CONFIG["nationality"]["table"];
};

const getNationalTeamTable = () => {
  return ENTITY_CONFIG["nationalTeam"]["table"];
};

/**
 *
 * @param params
 * @returns NationalityListResponse
 */
export async function getNationalitiesRepo(
  params: NationalityFilter,
): Promise<NationalityListResponse> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_nationalities", {
    p_search: params.search || null,
    p_confederation_id: params.confederationId ?? null,
    p_subregion_id: params.subregionId ?? null,
    p_sort_by: params.sortBy,
    p_sort_order: params.sortOrder,
    p_page: params.page,
    p_limit: params.limit,
  });

  if (error) throw error;

  const rows = (data ?? []) as DbNationalityListRpcRow[];
  const count = rows[0]?.total_count ?? 0;

  return createPaginatedResponse({
    items: (data ?? []).map(mapNationalityListItem),
    count,
    page: params.page,
    limit: params.limit,
  });
}

/**
 *
 * @param search
 * @param limit
 * @returns SearchResult[]
 */
export async function searchNationalitiesRepo(
  search: string,
  limit = 5,
): Promise<SearchResult[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getNationalityTable())
    .select(
      `
      id,
      name,
      slug,
      image
    `,
    )
    .ilike("name", `%${search}%`)
    .order("name", {
      ascending: true,
    })
    .limit(limit)
    .overrideTypes<DbEntitySearchRow[]>();

  if (error) throw error;

  if (!data || data.length === 0) return [];

  return data.map((data) =>
    mapEntitySearchResult(data, "nationality", STORAGE_BUCKETS.NATIONALITIES),
  );
}

/**
 *
 * @returns Option[]
 */
export async function getNationalityOptionsRepo(): Promise<Option[]> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getNationalityTable())
    .select(
      `
      id,
      name,
      image
    `,
    )
    .order("name", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  if (!data || data.length === 0) return [];

  return data.map((data) =>
    mapEntityOption(data, "nationality", STORAGE_BUCKETS.NATIONALITIES),
  );
}

/**
 *
 * @param id
 * @returns NationalityEditResponse | null
 */
export async function getNationalityEditRepo(
  id: string,
): Promise<NationalityEditResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getNationalityTable())
    .select("id, image, name, fifa_code, confederation_id, subregion_id")
    .eq("id", id)
    .maybeSingle()
    .overrideTypes<DbNationalityEditRow>();

  if (error) throw error;
  if (!data) return null;

  return mapNationalityEditResponse(data);
}

/**
 *
 * @param id
 * @returns NationalityDetailResponse | null
 */
export async function getNationalityDetailRepo(
  id: string,
): Promise<NationalityDetailResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase.rpc("get_nationality_detail", {
    p_nationality_id: id,
  });

  if (error) throw error;

  if (!data) return null;

  const row = data[0] as DbNationalityDetailRpcRow;

  return mapNationalityDetailResponse(row);
}

/**
 *
 * @param slug
 * @returns NationalityLookupResponse | null
 */
export async function getNationalityLookupRepo(
  slug: string,
): Promise<NationalityLookupResponse | null> {
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from(getNationalityTable())
    .select(`id, slug`)
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return data;
}

export async function ensureNationalityUniqueRepo({
  name,
  fifaCode,
  ignoreId,
}: {
  name: string;
  fifaCode: string;
  ignoreId?: string;
}): Promise<string> {
  const slug = slugify(name);

  await ensureUniqueFieldsRepo({
    table: getNationalityTable(),
    fields: [
      {
        field: "slug",
        value: slug,
        message: "Nationality name already exists",
      },
      {
        field: "fifa_code",
        value: fifaCode,
        message: "FIFA code already exists",
      },
    ],
    ignoreId,
  });

  return slug;
}

async function insertNationalTeam(nationId: string) {
  const supabase = await getSupabase();

  const nationalTeamInsert: NationalTeamCreateInput = {
    gender: Gender.MEN,
    age_group: AgeGroup.SENIOR,
    team_type: NationalTeamType.STANDARD,
    nation_id: nationId,
  };

  const { error } = await supabase
    .from(getNationalTeamTable())
    .insert(nationalTeamInsert);

  if (error) throw error;
}

/**
 *
 * @param nationality
 * @returns
 */
export async function createNationalityRepo(
  nationality: NationalityCreateInput,
): Promise<NationalityDetailResponse> {
  const supabase = await getSupabase();

  const slug = await ensureNationalityUniqueRepo({
    name: nationality.name,
    fifaCode: nationality.fifa_code,
  });

  const { data: insertedNationality, error } = await supabase
    .from(getNationalityTable())
    .insert({ ...nationality, slug })
    .select("*")
    .single();

  if (error) throw error;

  // Auto insert national men senior team
  insertNationalTeam(insertedNationality.id);

  const result = await getNationalityDetailRepo(insertedNationality.id);
  if (!result) {
    throw new Error("Failed to retrieve created nationality");
  }

  await createEntityActivityLog({
    action: ActivityLogAction.CREATE,
    entity: "nationality",
    entityId: result.id,
    name: result.name,
  });

  return result;
}

export async function updateNationalityRepo(
  id: string,
  nationality: NationalityUpdateInput,
): Promise<NationalityEditResponse> {
  const supabase = await getSupabase();

  const oldNationality = await requireEntity(
    getNationalityEditRepo,
    id,
    getNationalityLabel(),
  );

  const slug = await ensureNationalityUniqueRepo({
    name: nationality.name,
    fifaCode: nationality.fifa_code,
    ignoreId: id,
  });

  const { error } = await supabase
    .from(getNationalityTable())
    .update({
      ...nationality,
      slug,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;

  const result = await getNationalityEditRepo(id);

  if (!result) {
    throw new Error("Failed to retrieve updated nationality");
  }

  const changes = getChangedFields(oldNationality, result, [
    "name",
    "fifaCode",
    "confederationId",
    "image",
  ] as const);

  await createEntityActivityLog({
    action: ActivityLogAction.UPDATE,
    entity: "nationality",
    entityId: result.id,
    name: result.name,
    metadata: {
      changes,
    },
  });

  return result;
}

export async function deleteNationalityRepo(id: string): Promise<void> {
  const supabase = await getSupabase();

  const nationality = await requireEntity(
    getNationalityEditRepo,
    id,
    getNationalityLabel(),
  );

  const { error } = await supabase
    .from(getNationalityTable())
    .delete()
    .eq("id", id);

  if (error) throw error;

  await createEntityActivityLog({
    action: ActivityLogAction.DELETE,
    entity: "nationality",
    entityId: id,
    name: nationality.name,
  });
}
