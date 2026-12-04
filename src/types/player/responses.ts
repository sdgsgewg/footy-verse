import { PaginatedResponse } from "../api";
import { ClubTeamResponse } from "../club-team";
import { NationalityResponse } from "../nationality";
import { PlayerNationalityResponse } from "../player-nationality";
import { PlayerPositionResponse } from "../player-position";
import { PositionResponse } from "../position";
import { PositionCategoryResponse } from "../position-category";

// DTO API Response

export interface ShirtNumberResponse {
  clubTeam: number | null;
  nationalTeam: number | null;
}

// Player List

export interface PlayerListItem {
  id: string;

  shirtNumber: ShirtNumberResponse;

  imageUrl: string;
  shortName: string;
  slug: string;
  mainPosition: PositionResponse;

  dob: string;

  currentClubTeam: ClubTeamResponse | null;

  currentNationality: NationalityResponse;

  marketValue: number;
}

export type PlayerListResponse = PaginatedResponse<PlayerListItem>;

export interface GroupedPlayerListItem {
  category: PositionCategoryResponse;
  players: PlayerListItem[];
}

// Player Detail

// Model For Edit

export interface PlayerEditResponse {
  id: string;
  slug: string;
  fullName: string;
  shortName: string;
  image: string | null;

  dob: string;
  pob: string;

  height: number;
  weight: number;

  preferredFoot: string;
  marketValue: number;

  positions: PlayerPositionResponse[];
  nationalities: PlayerNationalityResponse[];
}

// Model View Detail

export interface PlayerSummaryResponse {
  shirtNumber: ShirtNumberResponse;

  imageUrl: string | null;
  shortName: string;

  dob: string;
  pob: string;

  currentNationalityImageUrl: string;
  currentNationalityName: string;

  height: string;
  mainPosition: string;

  marketValue: string;

  currentClubTeamName: string | null;
  currentClubTeamImageUrl: string | null;

  currentNationalTeamName: string | null;
  currentNationalTeamImageUrl: string | null;

  joinedAt: string | null;
  contractEnd: string | null;
}

export interface PlayerDetailResponse {
  id: string;
  imageUrl: string | null;
  fullName: string;
  shortName: string;
  slug: string;

  profile: {
    fullName: string;
    dob: string;
    pob: string;
    height: string;
    weight: string;
    preferredFoot: string;
    marketValue: string;

    mainPosition: PositionResponse;
    otherPositions: PositionResponse[];

    nationalities: NationalityResponse[];

    currentClubTeam: ClubTeamResponse | null;
    joinedAt: string | null;
    contractEnd: string | null;
  };
}
