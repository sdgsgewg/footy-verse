import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import {
  ClubDetailResponse,
  ClubEditResponse,
  ClubListItem,
  ClubResponse,
  ClubWithNationalityResponse,
  DbClubDetailRow,
  DbClubListRpcRow,
  DbClubRow,
  DbClubWithNationalityRow,
} from "@/types/club";
import { getModifiedNation } from "./formatter";
import { mapNationalityResponse } from "../nationalities/mapper";
import { IMAGES } from "@/constants/images";

export function mapClubListItem(club: DbClubListRpcRow): ClubListItem {
  const { id, image, short_name, slug, nationality_image, nationality_name } =
    club;

  return {
    id,
    imageUrl: image
      ? getImageUrl("club", STORAGE_BUCKETS.CLUBS, image)
      : IMAGES.COMMON.DEFAULT_CLUB,
    shortName: short_name,
    slug,
    nationality: {
      imageUrl: nationality_image
        ? getImageUrl(
            "nationality",
            STORAGE_BUCKETS.NATIONALITIES,
            nationality_image,
          )
        : IMAGES.COMMON.DEFAULT_NATION,
      name: nationality_name,
    },
  };
}

export function mapClubEditResponse(club: DbClubDetailRow): ClubEditResponse {
  const { id, image, short_name, full_name, nation_id } = club;

  return {
    id,
    image,
    shortName: short_name,
    fullName: full_name,
    nationId: nation_id,
  };
}

export function mapClubDetailResponse(
  club: DbClubDetailRow,
): ClubDetailResponse {
  const { id, image, full_name, short_name, slug, nation } = club;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, image),
    fullName: full_name,
    shortName: short_name,
    slug,
    nation: getModifiedNation(nation),
  };
}

// Helper

export function mapClubResponse(club: DbClubRow): ClubResponse {
  const { id, image, short_name } = club;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, image),
    shortName: short_name,
  };
}

export function mapClubWithNationalityResponse(
  club: DbClubWithNationalityRow,
): ClubWithNationalityResponse {
  const { id, image, short_name, nationality } = club;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, image),
    shortName: short_name,

    nation: mapNationalityResponse(nationality),
  };
}
