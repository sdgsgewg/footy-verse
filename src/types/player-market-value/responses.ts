// API Response DTO

// Player Market Value List

export interface ClubTeamResponse {
  imageUrl: string;
  name: string;
}

export interface PlayerMarketValueListItem {
  id: string;
  date: string;
  marketValue: number;
  clubTeam: ClubTeamResponse | null;
  playerAge: number;
}

// Player Contract Detail

// Model for Edit

export interface PlayerMarketValueEditResponse {
  // id: string;
  date: string;
  marketValue: number;
}

// Model View Detail

export interface PlayerMarketValueDetailResponse {
  id: string;
  date: string;
  marketValue: number;
}
