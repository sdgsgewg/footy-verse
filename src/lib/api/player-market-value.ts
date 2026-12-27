import {
  PlayerMarketValueEditResponse,
  PlayerMarketValueListItem,
  PlayerMarketValueQuery,
} from "@/types/player-market-value";
import { apiClient } from "./client";

/**
 *
 * @param playerId
 * @param params
 * @returns PlayerMarketValueListItem[]
 */
export const fetchPlayerMarketValues = async (
  playerId: string,
  params?: PlayerMarketValueQuery,
): Promise<PlayerMarketValueListItem[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: PlayerMarketValueListItem[];
  }>(`/players/${playerId}/market-values`, { params });

  return data.data;
};

/**
 *
 * @param playerId
 * @returns PlayerMarketValueEditResponse[]
 */
export const fetchPlayerMarketValuesForEdit = async (
  playerId: string,
): Promise<PlayerMarketValueEditResponse[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: PlayerMarketValueEditResponse[];
  }>(`/players/${playerId}/market-values/edit`);

  return data.data;
};

/**
 *
 * @param playerId
 * @param payload
 */
export const upsertPlayerMarketValue = async (
  playerId: string,
  payload: unknown,
) => {
  await apiClient.post(`/players/${playerId}/market-values`, payload);
};
