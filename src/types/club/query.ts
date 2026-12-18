import { DbNationalityRow, NationalitySummary } from "../nationality";
import { Club } from "./database";

// Supabase Query Result

// Club List

export interface DbClubListRpcRow {
  id: string;
  image: string | null;
  short_name: string;
  slug: string;

  nationality_image: string | null;
  nationality_name: string;

  total_count: number;
}

// Club Detail

export type DbClubDetailRow = Club & {
  nation: NationalitySummary | null;
};

// Helper

export type DbClubRow = Pick<Club, "id" | "short_name" | "image">;

export type DbClubWithNationalityRow = Pick<
  Club,
  "id" | "short_name" | "image"
> & {
  nationality: DbNationalityRow;
};
