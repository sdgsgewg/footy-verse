import { PlayerPositionResponse } from "@/types/player-position";
import { apiClient } from "./client";

/**
 *
 * @param playerId
 * @returns PlayerPositionResponse
 */
export const fetchPlayerPositions = async (
  playerId: string,
): Promise<PlayerPositionResponse> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: PlayerPositionResponse;
  }>(`/players/${playerId}/positions`);

  return data.data;
};
