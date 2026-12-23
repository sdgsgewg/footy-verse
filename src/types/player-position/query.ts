import { DbPositionRow } from "../position";
import { PlayerPosition } from "./database";

export type DbPlayerPositionRow = Pick<
  PlayerPosition,
  "display_order" | "position_id"
> & {
  position: DbPositionRow;
};

export type DbPlayerPositionListRpcRow = Pick<
  PlayerPosition,
  "id" | "display_order"
> & {
  position_id: string;
  position_name: string;
  position_display_order: number;
  position_category_id: string;
  position_category_name: string;
  position_category_display_order: number;
};
