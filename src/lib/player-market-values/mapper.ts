import {
  ClubTeamResponse,
  DbPlayerMarketValueEditRow,
  DbPlayerMarketValueListRpcRow,
  PlayerMarketValueEditResponse,
  PlayerMarketValueListItem,
} from "@/types/player-market-value";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";

export function mapPlayerMarketValueListItem(
  playerMarketValue: DbPlayerMarketValueListRpcRow,
): PlayerMarketValueListItem {
  const {
    id,
    date,
    market_value,
    club_team_image,
    club_team_name,
    player_age,
  } = playerMarketValue;

  const clubTeam: ClubTeamResponse | null =
    club_team_image || club_team_name
      ? {
          imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, club_team_image),
          name: club_team_name ?? "",
        }
      : null;

  return {
    id,
    date,
    marketValue: market_value,
    clubTeam,
    playerAge: player_age,
  };
}

export function mapPlayerMarketValuesForEditResponse(
  playerMarketValue: DbPlayerMarketValueEditRow,
): PlayerMarketValueEditResponse {
  const { market_value } = playerMarketValue;

  return {
    ...playerMarketValue,
    marketValue: market_value,
  };
}
