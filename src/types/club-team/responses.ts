// API Response DTO

import { ClubResponse } from "../club/responses";

// Club Team List

export interface ClubTeamListItem {
  id: string;
  imageUrl: string;
  name: string;
  gender: string;
  squadType: string;
  ageGroup: string | null;
}

// Club Team Detail

// Model for Edit

export interface ClubTeamEditResponse {
  id: string;
  gender: string;
  squadType: string;
  ageGroup: string | null;
}

// Model for Detail

export interface ClubTeamDetailResponse {
  id: string;
  imageUrl: string;
  name: string;
  gender: string;
  squadType: string;
  ageGroup: string | null;
  club: ClubResponse;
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
  gender: string;
  squadType: string;
  ageGroup: string | null;
}
