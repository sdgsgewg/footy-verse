import { ConfederationResponse } from "../confederation";
import { NationalityWithConfederationResponse } from "../nationality";

// API Response DTO

// National Team List

export interface NationalTeamListItem {
  id: string;
  imageUrl: string;
  name: string;
  gender: string;
  ageGroup: string;
  teamType: string;
}

// National Team Detail

// Model for Edit

export interface NationalTeamEditResponse {
  id: string;
  gender: string;
  ageGroup: string;
  teamType: string;
}

// Model for Detail

export interface NationalTeamDetailResponse {
  id: string;
  name: string;
  gender: string;
  ageGroup: string;
  teamType: string;
  nation: NationalityWithConfederationResponse;
}

// Model for Summary

export interface NationalTeamSummaryResponse {
  id: string;
  imageUrl: string;
  name: string;
  gender: string;
  ageGroup: string;
  teamType: string;
  squadSize: number;
  averageAge: number | null;
  foreignersAmount: number;
  foreignersPercentage: number;
  confederation: ConfederationResponse;
  totalMarketValue: string;
}

// Helper for other entity

export interface NationalTeamResponse {
  id: string;
  imageUrl: string;
  name: string;
  gender: string | null;
  ageGroup: string | null;
  teamType: string;
}
