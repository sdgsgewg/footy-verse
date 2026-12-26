import { DbConfederationRow } from "../confederation";
import { Nationality } from "./database";

// Supabase Query Result

// Nationality List

export interface DbNationalityListRpcRow {
  id: string;
  image: string | null;
  name: string;
  slug: string;
  fifa_code: string;

  confederation_image: string | null;
  confederation_name: string | null;

  region_image: string | null;
  region_name: string | null;

  subregion_image: string | null;
  subregion_name: string | null;

  total_count: number;
}

// Nationality Detail

export type DbNationalityEditRow = Pick<
  Nationality,
  "id" | "image" | "name" | "fifa_code" | "confederation_id" | "subregion_id"
>;

export interface DbNationalityDetailRpcRow {
  id: string;
  image: string | null;
  name: string;
  slug: string;
  fifa_code: string;

  confederation_image: string | null;
  confederation_name: string | null;

  region_image: string | null;
  region_name: string | null;

  subregion_image: string | null;
  subregion_name: string | null;
}

// Helper

export type DbNationalityRow = Pick<Nationality, "id" | "name" | "image">;

export type DbNationalityWithConfederationRow = Pick<
  Nationality,
  "id" | "name" | "image"
> & {
  confederation: DbConfederationRow | null;
};
