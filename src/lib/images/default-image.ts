import { Entity } from "@/config/entities";
import { IMAGES } from "@/constants/images";

/**
 *
 * @param entityKey
 * @returns
 */
export function getDefaultImage(entityKey: Entity): string {
  switch (entityKey) {
    case "player":
      return IMAGES.COMMON.DEFAULT_PLAYER;
    case "club":
      return IMAGES.COMMON.DEFAULT_CLUB;
    case "nationality":
      return IMAGES.COMMON.DEFAULT_NATION;
    case "confederation":
      return IMAGES.COMMON.DEFAULT;
    case "region":
      return IMAGES.COMMON.DEFAULT;
    case "competition":
      return IMAGES.COMMON.DEFAULT;
    default:
      return "";
  }
}
