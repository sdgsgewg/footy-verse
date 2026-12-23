import {
  DbPlayerNationalityListRpcRow,
  PlayerNationalityListItem,
} from "@/types/player-nationality";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import { IMAGES } from "@/constants/images";

export function mapPlayerNationalityListItem(
  playerNationality: DbPlayerNationalityListRpcRow,
): PlayerNationalityListItem {
  const { id, image, name, display_order } = playerNationality;

  return {
    id,
    imageUrl: image
      ? getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image)
      : IMAGES.COMMON.DEFAULT_NATION,
    name,
    displayOrder: display_order,
  };
}
