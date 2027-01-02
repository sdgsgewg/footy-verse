import { PaginatedResponse } from "../api";
import { PositionResponse } from "../position";
import { PositionCategoryResponse } from "../position-category";

// DTO API Response

export interface ShirtNumberResponse {
  clubTeam: number | null;
  nationalTeam: number | null;
}

export interface ClubTeamResponse {
  imageUrl: string;
  name: string;
}

export interface NationalityResponse {
  imageUrl: string;
  name: string;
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

interface PlayerPositionEditResponse {
  id: string;
  positionId: string;
  displayOrder: number;
}

export interface PlayerNationalityEditResponse {
  id: string;
  nationId: string;
  displayOrder: number;
}

export interface PlayerMarketValueEditResponse {
  id: string;
  date: string;
  marketValue: number;
}

interface PlayerClubTeamCareerEditResponse {
  id: string;
  playerCareerId: string;
  clubTeamId: string | null;

  career: {
    id: string;
    joinedAt: string | null;
    leftAt: string | null;
  };

  transfer: {
    id: string;
    fromClubTeamId: string | null;
    toClubTeamId: string | null;
    transferType: string;
    transferFee: number | null;
    transferDate: string;
  };

  contracts: {
    id: string;
    contractStart: string;
    contractEnd: string;
    grossSalary: number | null;
    netSalary: number | null;
  }[];

  shirtNumbers: {
    id: string;
    shirtNumber: number;
    startDate: string;
    endDate: string | null;
  }[];
}

interface PlayerNationalTeamCareerEditResponse {
  id: string;
  playerCareerId: string;
  nationalTeamId: string;

  career: {
    id: string;
    joinedAt: string | null;
    leftAt: string | null;
  };

  shirtNumbers: {
    id: string;
    shirtNumber: number;
    startDate: string;
    endDate: string | null;
  }[];
}

export interface PlayerEditResponse {
  id: string;
  image: string | null;
  fullName: string;
  shortName: string;
  slug: string;
  dob: string;
  pob: string;
  height: number;
  weight: number;
  preferredFoot: string;

  positions: PlayerPositionEditResponse[];
  nationalities: PlayerNationalityEditResponse[];
  marketValues: PlayerMarketValueEditResponse[];
  clubTeamCareers: PlayerClubTeamCareerEditResponse[];
  nationalTeamCareers: PlayerNationalTeamCareerEditResponse[];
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

export interface PlayerProfileResponse {
  fullName: string;
  dob: string;
  pob: string;
  height: string;
  weight: string;
  mainPosition: string;
  preferredFoot: string;
  currentClubTeam: ClubTeamResponse | null;
  marketValue: string;
  joinedAt: string;
  contractExpires: string;
  lastContractExtension: string;
}

export interface PlayerDetailResponse {
  id: string;
  imageUrl: string | null;
  fullName: string;
  shortName: string;
  slug: string;
}
