import {
  DbPlayerNationalityListRpcRow,
  PlayerNationalityListItem,
} from "@/types/player-nationality";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";

export function mapPlayerNationalityListItem(
  playerNationality: DbPlayerNationalityListRpcRow,
): PlayerNationalityListItem {
  const { id, image, name, display_order } = playerNationality;

  return {
    id,
    imageUrl: getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image),
    name,
    displayOrder: display_order,
  };
}
