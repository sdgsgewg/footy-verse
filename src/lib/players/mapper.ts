import {
  DbPlayerDetailRow,
  GroupedPlayerListItem,
  PlayerDetailResponse,
  PlayerEditResponse,
  PlayerListItem,
  PlayerSummaryResponse,
  DbPlayerSummaryRpcRow,
  DbPlayerListRpcRow,
  DbGroupedPlayerListRpcRow,
  ClubTeamResponse,
  NationalityResponse,
} from "@/types/player";

import {
  getCurrentClubTeam,
  getMainPosition,
  getNationalities,
  getOtherPositions,
} from "./selector";

import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import {
  formatDateOfBirth,
  formatPlayerHeight,
  formatPlayerWeight,
} from "./formatter";
import { formatDate } from "../utils/date";
import { formatEuroValue } from "../formatters/currency";
import { PositionResponse } from "@/types/position";
import { IMAGES } from "@/constants/images";

/**
 *
 * @param player
 * @returns PlayerListItem
 */
export function mapPlayerListItem(player: DbPlayerListRpcRow): PlayerListItem {
  const { short_name, market_value } = player;

  const mainPosition: PositionResponse = {
    id: player.main_position_id,
    name: player.main_position_name,
    displayOrder: player.main_position_display_order,
    category: {
      id: player.position_category_id,
      name: player.position_category_name,
      displayOrder: player.position_category_display_order,
    },
  };

  const currentClubTeam: ClubTeamResponse | null =
    player.current_club_team_image_url || player.current_club_team_name
      ? {
          imageUrl: player.current_club_team_image_url
            ? getImageUrl(
                "club",
                STORAGE_BUCKETS.CLUBS,
                player.current_club_team_image_url,
              )
            : IMAGES.COMMON.DEFAULT_CLUB,
          name: player.current_club_team_name ?? "",
        }
      : null;

  const currentNationality: NationalityResponse = {
    imageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_nationality_image_url,
    ),
    name: player.current_nationality_name,
  };

  return {
    ...player,
    shirtNumber: {
      clubTeam: player.club_team_shirt_number,
      nationalTeam: player.national_team_shirt_number,
    },
    imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image_url),
    shortName: short_name,
    dob: formatDateOfBirth(player.dob),
    mainPosition,
    currentClubTeam,
    currentNationality,
    marketValue: market_value,
  };
}

/**
 * Group players by their main position category.
 */
export function mapGroupedPlayers(
  players: DbGroupedPlayerListRpcRow[],
): GroupedPlayerListItem[] {
  const grouped = new Map<
    string,
    {
      category: GroupedPlayerListItem["category"];
      players: { item: PlayerListItem; positionDisplayOrder: number }[];
    }
  >();

  for (const player of players) {
    const playerItem = mapPlayerListItem({
      ...player,
      total_count: 0,
    });

    const category = {
      id: player.position_category_id,
      name: player.position_category_name,
      displayOrder: player.position_category_display_order,
    };

    const existing = grouped.get(category.id);

    if (existing) {
      existing.players.push({
        item: playerItem,
        positionDisplayOrder: player.main_position_display_order,
      });
      continue;
    }

    grouped.set(category.id, {
      category,
      players: [
        {
          item: playerItem,
          positionDisplayOrder: player.main_position_display_order,
        },
      ],
    });
  }

  return Array.from(grouped.values())
    .map((group) => ({
      category: group.category,
      players: [...group.players]
        .sort(
          (a, b) =>
            a.positionDisplayOrder - b.positionDisplayOrder ||
            b.item.marketValue - a.item.marketValue,
        )
        .map((p) => p.item),
    }))
    .sort((a, b) => a.category.displayOrder - b.category.displayOrder);
}

export function mapPlayerEditResponse(
  player: DbPlayerDetailRow,
): PlayerEditResponse {
  const {
    full_name,
    short_name,
    preferred_foot,
    market_value,
    player_positions,
    player_nationalities,
  } = player;

  return {
    ...player,

    fullName: full_name,
    shortName: short_name,

    preferredFoot: preferred_foot,
    marketValue: market_value,

    positions: player_positions.map((pp) => ({
      positionId: pp.position.id,
      displayOrder: pp.display_order,
    })),

    nationalities: player_nationalities.map((pn) => ({
      nationId: pn.nationality.id,
      displayOrder: pn.display_order,
    })),
  };
}

export function mapPlayerDetailResponse(
  player: DbPlayerDetailRow,
): PlayerDetailResponse {
  const dob = formatDateOfBirth(player.dob);
  const height = formatPlayerHeight(player.height);
  const weight = formatPlayerWeight(player.weight);
  const marketValue = formatEuroValue(player.market_value);

  const mainPosition = getMainPosition(player.player_positions);
  const otherPositions = getOtherPositions(player.player_positions);

  const nationalities = getNationalities(player.player_nationalities);

  const currentClubTeam = getCurrentClubTeam(player);

  return {
    id: player.id,
    imageUrl:
      getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image) ?? null,
    fullName: player.full_name,
    shortName: player.short_name,
    slug: player.slug,

    profile: {
      fullName: player.full_name,
      dob,
      pob: player.pob,
      height,
      weight,
      preferredFoot: player.preferred_foot,
      marketValue,
      mainPosition,
      otherPositions,
      nationalities,
      currentClubTeam: currentClubTeam ?? null,
    },
  };
}

export function mapPlayerSummaryResponse(
  player: DbPlayerSummaryRpcRow,
): PlayerSummaryResponse {
  const dob = formatDateOfBirth(player.dob);
  const height = formatPlayerHeight(player.height);
  const marketValue = formatEuroValue(player.market_value);

  return {
    shirtNumber: {
      clubTeam: player.club_team_shirt_number,
      nationalTeam: player.national_team_shirt_number,
    },
    imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image_url),
    shortName: player.short_name,
    dob,
    pob: player.pob,
    currentNationalityImageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_nationality_image_url,
    ),
    currentNationalityName: player.current_nationality_name,
    height,
    mainPosition: player.main_position,
    marketValue,
    currentClubTeamName: player.current_club_team_name,
    currentClubTeamImageUrl: getImageUrl(
      "club",
      STORAGE_BUCKETS.CLUBS,
      player.current_club_team_image_url,
    ),
    currentNationalTeamName: player.current_national_team_name,
    currentNationalTeamImageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_national_team_image_url,
    ),
    joinedAt: player.joined_at ? formatDate(player.joined_at) : null,
    contractEnd: player.contract_end ? formatDate(player.contract_end) : null,
  };
}
