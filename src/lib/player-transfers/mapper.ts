import {
  AllPlayerTransferListItem,
  DbAllPlayerTransferListRow,
  DbPlayerTransferDetailRow,
  DbPlayerTransferListRow,
  PlayerTransferDetailResponse,
  PlayerTransferEditResponse,
  PlayerTransferListItem,
} from "@/types/player-transfer";

import { DbPlayerTransferRow } from "@/types/player-transfer";
import { mapSeasonResponse } from "../seasons/mapper";
import { formatEuroValue } from "../formatters/currency";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import { mapClubTeamResponse } from "../club-teams/mapper";

// function mapFallbackTeam(transferType: string): ClubTeamResponse {
//   if (transferType === TransferType.RELEASED) {
//     return {
//       id: "",
//       imageUrl: IMAGES.COMMON.DEFAULT_CLUB,
//       name: "Free Agent",
//     };
//   }

//   if (transferType === TransferType.RETIRED) {
//     return {
//       id: "",
//       imageUrl: IMAGES.COMMON.DEFAULT_CLUB,
//       name: "Retired",
//     };
//   }

//   return {
//     id: "",
//     imageUrl: IMAGES.COMMON.DEFAULT_CLUB,
//     name: "Unknown",
//   };
// }

export function mapAllPlayerTransferListItem(
  playerTransfer: DbAllPlayerTransferListRow,
): AllPlayerTransferListItem {
  const {
    id,

    transfer_type,
    transfer_fee,
    transfer_date,

    player_club_team_career,
    from_club_team,
    to_club_team,
  } = playerTransfer;

  const { player } = player_club_team_career.player_career;

  return {
    id,

    player: {
      id: player.id,
      slug: player.slug,
      shortName: player.short_name,
      imageUrl: getImageUrl("player", STORAGE_BUCKETS.PLAYERS, player.image),
    },

    transferType: transfer_type,
    transferFee: transfer_fee ? formatEuroValue(transfer_fee) : "-",
    transferDate: transfer_date,

    season: mapSeasonResponse(transfer_date),
    fromClubTeam: from_club_team ? mapClubTeamResponse(from_club_team) : null,
    toClubTeam: to_club_team ? mapClubTeamResponse(to_club_team) : null,
  };
}

export function mapPlayerTransferListItem(
  playerTransfer: DbPlayerTransferListRow,
): PlayerTransferListItem {
  const {
    id,
    transfer_type,
    transfer_fee,
    transfer_date,
    from_club_team,
    to_club_team,
  } = playerTransfer;

  return {
    id,
    transferType: transfer_type,
    transferFee: transfer_fee ? formatEuroValue(transfer_fee) : "-",
    transferDate: transfer_date,

    season: mapSeasonResponse(transfer_date),
    fromClubTeam: from_club_team ? mapClubTeamResponse(from_club_team) : null,
    toClubTeam: to_club_team ? mapClubTeamResponse(to_club_team) : null,
  };
}

export function mapPlayerTransferEditResponse(
  playerTransfer: DbPlayerTransferDetailRow,
): PlayerTransferEditResponse {
  const {
    id,
    transfer_type,
    transfer_fee,
    transfer_date,
    from_club_team_id,
    to_club_team_id,
  } = playerTransfer;

  return {
    id,
    fromClubTeamId: from_club_team_id,
    toClubTeamId: to_club_team_id,
    transferType: transfer_type,
    transferFee: transfer_fee,
    transferDate: transfer_date,
  };
}

export function mapPlayerTransferDetailResponse(
  playerTransfer: DbPlayerTransferDetailRow | DbPlayerTransferRow,
): PlayerTransferDetailResponse {
  const {
    id,
    transfer_type,
    transfer_fee,
    transfer_date,
    from_club_team,
    to_club_team,
  } = playerTransfer;

  return {
    id,
    transferType: transfer_type,
    transferFee: transfer_fee ?? null,
    transferDate: transfer_date,

    season: mapSeasonResponse(transfer_date),
    fromClubTeam: from_club_team ? mapClubTeamResponse(from_club_team) : null,
    toClubTeam: to_club_team ? mapClubTeamResponse(to_club_team) : null,
  };
}
