import {
  ClubTeamDetailResponse,
  ClubTeamEditResponse,
  ClubTeamListItem,
  ClubTeamResponse,
  ClubTeamSummaryResponse,
  DbClubTeamDetailRow,
  DbClubTeamEditRpcRow,
  DbClubTeamListRow,
  DbClubTeamRow,
  DbClubTeamSummaryRpcRow,
} from "@/types/club-team";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import { formatClubTeamName } from "./formatter";
import { formatEuroValue } from "../formatters/currency";
import { CompetitionSeasonWinnerResponse } from "@/types/competition-season";
import { mapClubResponse } from "../clubs/mapper";

export function mapClubTeamListItem(
  clubTeam: DbClubTeamListRow,
): ClubTeamListItem {
  const { id, gender, squad_type, age_group, club } = clubTeam;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, club.image),
    name: formatClubTeamName(clubTeam),
    gender,
    squadType: squad_type,
    ageGroup: age_group,
  };
}

export function mapClubTeamsForEditResponse(
  clubTeam: DbClubTeamEditRpcRow,
): ClubTeamEditResponse {
  const { id, gender, squad_type, age_group } = clubTeam;

  return {
    id,
    gender,
    squadType: squad_type,
    ageGroup: age_group,
  };
}

export function mapClubTeamDetailResponse(
  clubTeam: DbClubTeamDetailRow,
): ClubTeamDetailResponse {
  const { id, gender, squad_type, age_group, club } = clubTeam;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, club.image),
    name: formatClubTeamName(clubTeam),
    gender,
    squadType: squad_type,
    ageGroup: age_group ?? null,
    club: mapClubResponse(club),
  };
}

export function mapClubTeamSummaryResponse(
  clubTeam: DbClubTeamSummaryRpcRow,
): ClubTeamSummaryResponse {
  const {
    id,
    image,
    name,
    squad_type,
    age_group,
    squad_size,
    average_age,
    foreigners_amount,
    foreigners_percentage,
    senior_national_team_players,
    total_market_value,
  } = clubTeam;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, image),
    name,
    squadType: squad_type,
    ageGroup: age_group ?? null,
    squadSize: squad_size,
    averageAge: average_age ?? null,
    foreignersAmount: foreigners_amount,
    foreignersPercentage: foreigners_percentage,
    seniorNationalTeamPlayers: senior_national_team_players,
    totalMarketValue: formatEuroValue(total_market_value),
  };
}

// Helpers

export function mapClubTeamResponse(clubTeam: DbClubTeamRow): ClubTeamResponse {
  const { id, gender, squad_type, age_group, club } = clubTeam;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, club.image),
    name: formatClubTeamName(clubTeam),
    gender,
    squadType: squad_type,
    ageGroup: age_group,
  };
}

/**
 *
 * @param clubTeam
 * @returns
 */
export function mapClubTeamToWinnerResponse(
  clubTeam: DbClubTeamRow,
): CompetitionSeasonWinnerResponse {
  const { id, club } = clubTeam;

  return {
    id,
    imageUrl: getImageUrl("club", STORAGE_BUCKETS.CLUBS, club.image),
    name: formatClubTeamName(clubTeam),
  };
}
