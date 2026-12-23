import { PlayerNationalityListItem } from "@/types/player-nationality";
import { apiClient } from "./client";

/**
 *
 * @param playerId
 * @returns PlayerNationalityListItem[]
 */
export const fetchPlayerNationalities = async (
  playerId: string,
): Promise<PlayerNationalityListItem[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: PlayerNationalityListItem[];
  }>(`/players/${playerId}/nationalities`);

  return data.data;
};
