import {
  DbNationalityDetailRpcRow,
  DbNationalityEditRow,
  DbNationalityListRpcRow,
  DbNationalityRow,
  DbNationalityWithConfederationRow,
  NationalityDetailResponse,
  NationalityEditResponse,
  NationalityListItem,
  NationalityResponse,
  NationalityWithConfederationResponse,
} from "@/types/nationality";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import { LocationResponse } from "@/types/competition";
import { mapConfederationResponse } from "../confederations/mapper";
import { ENTITY_CONFIG } from "@/config/entities";

/**
 *
 * @param nationality
 * @returns NationalityListItem
 */
export function mapNationalityListItem(
  nationality: DbNationalityListRpcRow,
): NationalityListItem {
  const {
    id,
    image,
    name,
    slug,
    fifa_code,
    confederation_image,
    confederation_name,
    region_image,
    region_name,
    subregion_image,
    subregion_name,
  } = nationality;

  return {
    id,
    imageUrl: getImageUrl(
      "nationality",
      ENTITY_CONFIG["nationality"]["storageBucket"],
      image,
    ),
    name,
    slug,
    fifaCode: fifa_code,

    confederation:
      confederation_image && confederation_name
        ? {
            imageUrl: getImageUrl(
              "confederation",
              STORAGE_BUCKETS.CONFEDERATIONS,
              confederation_image,
            ),
            name: confederation_name,
          }
        : null,

    region:
      region_image && region_name
        ? {
            imageUrl: getImageUrl(
              "region",
              STORAGE_BUCKETS.REGIONS,
              region_image,
            ),
            name: region_name,
          }
        : null,

    subregion:
      subregion_image && subregion_name
        ? {
            imageUrl: getImageUrl(
              "region",
              STORAGE_BUCKETS.REGIONS,
              subregion_image,
            ),
            name: subregion_name,
          }
        : null,
  };
}

export function mapNationalityEditResponse(
  nationality: DbNationalityEditRow,
): NationalityEditResponse {
  const { id, image, name, fifa_code, confederation_id, subregion_id } =
    nationality;

  return {
    id,
    image,
    name,
    fifaCode: fifa_code,
    confederationId: confederation_id ?? null,
    subregionId: subregion_id ?? null,
  };
}

export function mapNationalityDetailResponse(
  nationality: DbNationalityDetailRpcRow,
): NationalityDetailResponse {
  const {
    id,
    image,
    name,
    slug,
    fifa_code,
    confederation_image,
    confederation_name,
    region_image,
    region_name,
    subregion_image,
    subregion_name,
  } = nationality;

  return {
    id,
    imageUrl: getImageUrl(
      "nationality",
      ENTITY_CONFIG["nationality"]["storageBucket"],
      image,
    ),
    name,
    slug,
    fifaCode: fifa_code,

    confederation:
      confederation_image && confederation_name
        ? {
            imageUrl: getImageUrl(
              "confederation",
              STORAGE_BUCKETS.CONFEDERATIONS,
              confederation_image,
            ),
            name: confederation_name,
          }
        : null,

    region:
      region_image && region_name
        ? {
            imageUrl: getImageUrl(
              "region",
              STORAGE_BUCKETS.REGIONS,
              region_image,
            ),
            name: region_name,
          }
        : null,

    subregion:
      subregion_image && subregion_name
        ? {
            imageUrl: getImageUrl(
              "region",
              STORAGE_BUCKETS.REGIONS,
              subregion_image,
            ),
            name: subregion_name,
          }
        : null,
  };
}

// Helpers

export function mapNationalityResponse(
  nationality: DbNationalityRow,
): NationalityResponse {
  const { id, name, image } = nationality;

  return {
    id,
    imageUrl: getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image),
    name,
  };
}

export function mapNationalityWithConfederationResponse(
  nationality: DbNationalityWithConfederationRow,
): NationalityWithConfederationResponse {
  const { id, name, image, confederation } = nationality;

  return {
    id,
    imageUrl: getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image),
    name,

    confederation: confederation
      ? mapConfederationResponse(confederation)
      : null,
  };
}

export function mapNationalityToLocationResponse(
  nationality: DbNationalityRow,
): LocationResponse {
  const { id, name, image } = nationality;

  return {
    type: "nationality" as const,
    id,
    imageUrl: getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image),
    name,
  };
}
