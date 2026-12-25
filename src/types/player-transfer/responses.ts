// API Response DTO

import { ClubTeamResponse } from "../club-team";

// All Players Transfer List

export interface AllPlayerTransferListItem {
  id: string;

  player: {
    id: string;
    slug: string;
    shortName: string;
    imageUrl: string;
  };

  transferType: string;
  transferFee: string | null;
  transferDate: string;
  season: string;

  fromClubTeam: ClubTeamResponse | null;
  toClubTeam: ClubTeamResponse | null;
}

// Player Transfer List

export interface PlayerTransferListItem {
  id: string;
  transferType: string;
  transferFee: string;
  transferDate: string;

  season: string;
  fromClubTeam: ClubTeamResponse | null;
  toClubTeam: ClubTeamResponse | null;
}

// Player Transfer Detail

// Model for Edit

export interface PlayerTransferEditResponse {
  id: string;
  fromClubTeamId: string | null;
  toClubTeamId: string | null;
  transferType: string;
  transferFee: number | null;
  transferDate: string;
}

// Model View Detail

export interface PlayerTransferDetailResponse {
  id: string;
  transferType: string;
  transferFee: number | null;
  transferDate: string;

  season: string;
  fromClubTeam: ClubTeamResponse | null;
  toClubTeam: ClubTeamResponse | null;
}
