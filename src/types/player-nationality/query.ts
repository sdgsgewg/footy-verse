import { Nationality, NationalitySummary } from "../nationality";
import { PlayerNationality } from "./database";

export type DbPlayerNationalityRow = Pick<
  PlayerNationality,
  "display_order" | "nation_id"
> & {
  nationality: NationalitySummary;
};

export type DbPlayerNationalityListRpcRow = Pick<
  PlayerNationality,
  "id" | "display_order"
> &
  Pick<Nationality, "image" | "name">;
