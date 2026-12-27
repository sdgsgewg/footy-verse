import {
  NationalTeamDetailResponse,
  NationalTeamEditResponse,
  NationalTeamListItem,
  NationalTeamQuery,
  NationalTeamSummaryResponse,
} from "@/types/national-team";
import { apiClient } from "./client";
import { Option } from "@/types/option";
import { ApiResponse } from "@/types/api";

const baseRouteNationality = "/nationalities";
const baseRouteNationalTeam = "/national-teams";

/**
 *
 * @param params
 * @returns NationalTeamListItem[]
 */
export const fetchNationalTeams = async (
  params?: NationalTeamQuery,
): Promise<NationalTeamListItem[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: NationalTeamListItem[];
  }>(`${baseRouteNationalTeam}`, {
    params,
  });

  return data.data;
};

/**
 *
 * @returns Option[]
 */
export const fetchNationalTeamOptions = async (): Promise<Option[]> => {
  const { data } = await apiClient.get<ApiResponse<Option[]>>(
    `${baseRouteNationalTeam}/options`,
  );

  return data.data;
};

/**
 *
 * @param nationId
 * @returns NationalTeamEditResponse[]
 */
export const fetchNationalTeamsForEdit = async (
  nationId: string,
): Promise<NationalTeamEditResponse[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: NationalTeamEditResponse[];
  }>(`${baseRouteNationality}/${nationId}/teams/edit`);

  return data.data;
};

/**
 *
 * @param nationId
 * @param teamId
 * @returns NationalTeamDetailResponse
 */
export const fetchNationalTeamDetail = async (
  nationId: string,
  teamId: string,
): Promise<NationalTeamDetailResponse> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: NationalTeamDetailResponse;
  }>(`${baseRouteNationality}/${nationId}/teams/${teamId}`);

  return data.data;
};

/**
 *
 * @param nationId
 * @param teamId
 * @returns NationalTeamSummaryResponse
 */
export const fetchNationalTeamSummary = async (
  nationId: string,
  teamId: string,
): Promise<NationalTeamSummaryResponse> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: NationalTeamSummaryResponse;
  }>(`${baseRouteNationality}/${nationId}/teams/${teamId}/summary`);

  return data.data;
};

/**
 *
 * @param nationId
 * @param payload
 */
export const upsertNationalTeams = async (
  nationId: string,
  payload: unknown,
) => {
  await apiClient.post(`${baseRouteNationality}/${nationId}/teams`, payload);
};

/**
 *
 * @param nationId
 * @param teamId
 */
export const deleteNationalTeam = async (nationId: string, teamId: string) => {
  await apiClient.delete(`${baseRouteNationality}/${nationId}/teams/${teamId}`);
};
