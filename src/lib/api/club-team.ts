import {
  ClubTeamDetailResponse,
  ClubTeamEditResponse,
  ClubTeamFilter,
  ClubTeamListItem,
  ClubTeamSummaryResponse,
} from "@/types/club-team";
import { apiClient } from "./client";
import { Option } from "@/types/option";
import { ApiResponse } from "@/types/api";

const baseRouteClub = "/clubs";
const baseRouteClubTeam = "/club-teams";

/**
 *
 * @param clubId
 * @param params
 * @returns ClubTeamListItem[]
 */
export const fetchClubTeams = async (
  params?: ClubTeamFilter,
): Promise<ClubTeamListItem[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: ClubTeamListItem[];
  }>(`${baseRouteClubTeam}`, {
    params,
  });

  return data.data;
};

/**
 *
 * @returns Option[]
 */
export const fetchClubTeamOptions = async (): Promise<Option[]> => {
  const { data } = await apiClient.get<ApiResponse<Option[]>>(
    `${baseRouteClubTeam}/options`,
  );

  return data.data;
};

/**
 *
 * @param clubId
 * @returns ClubTeamEditResponse[]
 */
export const fetchClubTeamsForEdit = async (
  clubId: string,
): Promise<ClubTeamEditResponse[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: ClubTeamEditResponse[];
  }>(`${baseRouteClub}/${clubId}/teams/edit`);

  return data.data;
};

/**
 *
 * @param clubId
 * @param teamId
 * @returns ClubTeamDetailResponse
 */
export const fetchClubTeamDetail = async (
  clubId: string,
  teamId: string,
): Promise<ClubTeamDetailResponse> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: ClubTeamDetailResponse;
  }>(`${baseRouteClub}/${clubId}/teams/${teamId}`);

  return data.data;
};

/**
 *
 * @param clubId
 * @param teamId
 * @returns ClubTeamSummaryResponse
 */
export const fetchClubTeamSummary = async (
  clubId: string,
  teamId: string,
): Promise<ClubTeamSummaryResponse> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: ClubTeamSummaryResponse;
  }>(`${baseRouteClub}/${clubId}/teams/${teamId}/summary`);

  return data.data;
};

/**
 *
 * @param clubId
 * @param payload
 */
export const upsertClubTeams = async (clubId: string, payload: unknown) => {
  await apiClient.post(`${baseRouteClub}/${clubId}/teams`, payload);
};

/**
 *
 * @param clubId
 * @param teamId
 */
export const deleteClubTeam = async (clubId: string, teamId: string) => {
  await apiClient.delete(`${baseRouteClub}/${clubId}/teams/${teamId}`);
};
