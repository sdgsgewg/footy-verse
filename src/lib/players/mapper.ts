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
  DbPlayerProfileRpcRow,
  PlayerProfileResponse,
  DbPlayerEditRpcResponse,
} from "@/types/player";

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
    player.current_club_team_image || player.current_club_team_name
      ? {
          imageUrl: getImageUrl(
            "club",
            STORAGE_BUCKETS.CLUBS,
            player.current_club_team_image,
          ),
          name: player.current_club_team_name ?? "",
        }
      : null;

  const currentNationality: NationalityResponse = {
    imageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_nationality_image,
    ),
    name: player.current_nationality_name,
  };

  return {
    ...player,
    shirtNumber: {
      clubTeam: player.club_team_shirt_number,
      nationalTeam: player.national_team_shirt_number,
    },
    imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image),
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
  player: DbPlayerEditRpcResponse,
): PlayerEditResponse {
  const {
    full_name,
    short_name,
    preferred_foot,
    positions,
    nationalities,
    market_values,
    club_team_careers,
    national_team_careers,
  } = player;

  return {
    ...player,

    fullName: full_name,
    shortName: short_name,

    preferredFoot: preferred_foot,

    positions: positions.map((pp) => ({
      id: pp.id,
      positionId: pp.position_id,
      displayOrder: pp.display_order,
    })),

    nationalities: nationalities.map((pn) => ({
      id: pn.id,
      nationId: pn.nation_id,
      displayOrder: pn.display_order,
    })),

    marketValues: market_values.map((mv) => ({
      id: mv.id,
      date: mv.date,
      marketValue: mv.market_value,
    })),

    clubTeamCareers: club_team_careers.map((ctc) => ({
      id: ctc.id,
      playerCareerId: ctc.player_career_id,
      clubTeamId: ctc.club_team_id,

      career: {
        id: ctc.career.id,
        joinedAt: ctc.career.joined_at,
        leftAt: ctc.career.left_at,
      },

      transfer: {
        id: ctc.transfer.id,
        fromClubTeamId: ctc.transfer.from_club_team_id,
        toClubTeamId: ctc.transfer.to_club_team_id,
        transferType: ctc.transfer.transfer_type,
        transferFee: ctc.transfer.transfer_fee,
        transferDate: ctc.transfer.transfer_date,
      },

      contracts: ctc.contracts.map((cn) => ({
        id: cn.id,
        contractStart: cn.contract_start,
        contractEnd: cn.contract_end,
        grossSalary: cn.gross_salary,
        netSalary: cn.net_salary,
      })),

      shirtNumbers: ctc.shirt_numbers.map((sn) => ({
        id: sn.id,
        shirtNumber: sn.shirt_number,
        startDate: sn.start_date,
        endDate: sn.end_date,
      })),
    })),

    nationalTeamCareers: national_team_careers.map((ntc) => ({
      id: ntc.id,
      playerCareerId: ntc.player_career_id,
      nationalTeamId: ntc.national_team_id,

      career: {
        id: ntc.career.id,
        joinedAt: ntc.career.joined_at,
        leftAt: ntc.career.left_at,
      },

      shirtNumbers: ntc.shirt_numbers.map((sn) => ({
        id: sn.id,
        shirtNumber: sn.shirt_number,
        startDate: sn.start_date,
        endDate: sn.end_date,
      })),
    })),
  };
}

export function mapPlayerDetailResponse(
  player: DbPlayerDetailRow,
): PlayerDetailResponse {
  return {
    id: player.id,
    imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image),
    fullName: player.full_name,
    shortName: player.short_name,
    slug: player.slug,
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
    imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image),
    shortName: player.short_name,
    dob,
    pob: player.pob,
    currentNationalityImageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_nationality_image,
    ),
    currentNationalityName: player.current_nationality_name,
    height,
    mainPosition: player.main_position,
    marketValue,
    currentClubTeamName: player.current_club_team_name,
    currentClubTeamImageUrl: getImageUrl(
      "club",
      STORAGE_BUCKETS.CLUBS,
      player.current_club_team_image,
    ),
    currentNationalTeamName: player.current_national_team_name,
    currentNationalTeamImageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      player.current_national_team_image,
    ),
    joinedAt: player.joined_at ? formatDate(player.joined_at) : null,
    contractEnd: player.contract_end ? formatDate(player.contract_end) : null,
  };
}

export function mapPlayerProfileResponse(
  player: DbPlayerProfileRpcRow,
): PlayerProfileResponse {
  const dob = formatDateOfBirth(player.dob);
  const height = formatPlayerHeight(player.height);
  const weight = formatPlayerWeight(player.weight);
  const marketValue = formatEuroValue(player.market_value);

  const currentClubTeam: ClubTeamResponse | null =
    player.current_club_team_image || player.current_club_team_name
      ? {
          imageUrl: getImageUrl(
            "club",
            STORAGE_BUCKETS.CLUBS,
            player.current_club_team_image,
          ),
          name: player.current_club_team_name ?? "",
        }
      : null;

  return {
    fullName: player.full_name,
    dob,
    pob: player.pob,
    height,
    weight,
    mainPosition: player.main_position,
    preferredFoot: player.preferred_foot,
    currentClubTeam,
    marketValue,
    joinedAt: player.joined_at ? formatDate(player.joined_at) : "-",
    contractExpires: player.contract_expires
      ? formatDate(player.contract_expires)
      : "-",
    lastContractExtension: player.last_contract_extension
      ? formatDate(player.last_contract_extension)
      : "-",
  };
}
