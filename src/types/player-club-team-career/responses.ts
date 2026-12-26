import { ClubTeamResponse } from "../club-team";
import {
  PlayerCareerDetailResponse,
  PlayerCareerEditResponse,
} from "../player-career";
import {
  PlayerContractDetailResponse,
  PlayerContractEditResponse,
} from "../player-contract";
import {
  PlayerShirtNumberDetailResponse,
  PlayerShirtNumberEditResponse,
} from "../player-shirt-number";
import {
  PlayerTransferDetailResponse,
  PlayerTransferEditResponse,
} from "../player-transfer";

// API Response DTO

// Player Club Career List

export interface PlayerClubTeamCareerListItem {
  id: string;
  imageUrl: string;
  name: string;
  joinedAt: string | null;
  leftAt: string | null;
}

// Player Club Career Detail

// Model For Edit

export interface PlayerClubTeamCareerEditResponse {
  id: string;
  clubTeamId: string | null;
  playerCareerId: string;

  career: PlayerCareerEditResponse;
  contracts: PlayerContractEditResponse[];
  shirtNumbers: PlayerShirtNumberEditResponse[];
  transfer: PlayerTransferEditResponse;
}

// Model View Detail

export interface PlayerClubTeamCareerDetailResponse {
  id: string;

  clubTeam: ClubTeamResponse | null;
  career: PlayerCareerDetailResponse;
  contracts: PlayerContractDetailResponse[];
  shirtNumbers: PlayerShirtNumberDetailResponse[];
  transfer: PlayerTransferDetailResponse;
}
