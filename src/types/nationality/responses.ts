import { PaginatedResponse } from "../api";
import { ConfederationResponse } from "../confederation";
import { EntityResponse } from "../entity";

// Nationality List

export interface NationalityListItem {
  id: string;
  imageUrl: string;
  name: string;
  slug: string;
  fifaCode: string;

  confederation: EntityResponse | null;

  region: EntityResponse | null;

  subregion: EntityResponse | null;
}

export type NationalityListResponse = PaginatedResponse<NationalityListItem>;

// Nationality Detail

// Model for Edit

export interface NationalityEditResponse {
  id: string;
  image: string | null;
  name: string;
  fifaCode: string;
  confederationId: string | null;
  subregionId: string | null;
}

// Model View Detail

export interface NationalityDetailResponse {
  id: string;
  imageUrl: string;
  name: string;
  slug: string;
  fifaCode: string;

  confederation: {
    imageUrl: string;
    name: string;
  } | null;

  region: {
    imageUrl: string;
    name: string;
  } | null;

  subregion: {
    imageUrl: string;
    name: string;
  } | null;
}

// Helper for other entity

export interface NationalityResponse {
  id: string;
  imageUrl: string;
  name: string;
}

export interface NationalityWithConfederationResponse {
  id: string;
  imageUrl: string;
  name: string;

  confederation: ConfederationResponse | null;
}
