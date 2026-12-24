// API Response DTO

// Club Team List

export interface ClubTeamListItem {
  id: string;
  imageUrl: string;
  name: string;
  squadType: string;
  ageGroup: string | null;
}

// Club Team Detail

// Model for Edit

export interface ClubTeamEditResponse {
  id: string;
  squadType: string;
  ageGroup: string | null;
}

// Model for Detail

export interface ClubTeamDetailResponse {
  id: string;
  imageUrl: string;
  name: string;
  squadType: string;
  ageGroup: string | null;
  squadSize: number;
  averageAge: number | null;
  foreignersAmount: number;
  foreignersPercentage: number;
  seniorNationalTeamPlayers: number;
  totalMarketValue: string;
}

// Model for Summary

export interface ClubTeamSummaryResponse {
  id: string;
  imageUrl: string;
  name: string;
  squadType: string;
  ageGroup: string | null;
  squadSize: number;
  averageAge: number | null;
  foreignersAmount: number;
  foreignersPercentage: number;
  seniorNationalTeamPlayers: number;
  totalMarketValue: string;
}

// Helper for other entity

export interface ClubTeamResponse {
  id: string;
  imageUrl: string;
  name: string;
  squadType: string;
  ageGroup: string | null;
}
