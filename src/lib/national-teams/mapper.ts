import {
  DbNationalTeamDetailRow,
  DbNationalTeamListRow,
  NationalTeamDetailResponse,
  NationalTeamEditResponse,
  NationalTeamListItem,
  NationalTeamResponse,
  DbNationalTeamRow,
  DbNationalTeamSummaryRpcRow,
  NationalTeamSummaryResponse,
  DbNationalTeamEditRpcRow,
} from "@/types/national-team";
import { getImageUrl } from "../images/image-url";
import { STORAGE_BUCKETS } from "../storage";
import { formatNationalTeamName } from "./formatter";
import { formatEuroValue } from "../formatters/currency";
import { mapNationalityWithConfederationResponse } from "../nationalities/mapper";
import { CompetitionSeasonWinnerResponse } from "@/types/competition-season";
import { ConfederationResponse } from "@/types/confederation";

export function mapNationalTeamListItem(
  nationalTeam: DbNationalTeamListRow,
): NationalTeamListItem {
  const { id, gender, age_group, team_type, nation } = nationalTeam;

  return {
    id,
    imageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      nation.image,
    ),
    name: formatNationalTeamName(nationalTeam),
    gender: gender,
    ageGroup: age_group,
    teamType: team_type,
  };
}

export function mapNationalTeamsForEditResponse(
  nationalTeam: DbNationalTeamEditRpcRow,
): NationalTeamEditResponse {
  const { id, gender, age_group, team_type } = nationalTeam;

  return {
    id,
    gender,
    ageGroup: age_group,
    teamType: team_type,
  };
}

export function mapNationalTeamDetailResponse(
  nationalTeam: DbNationalTeamDetailRow,
): NationalTeamDetailResponse {
  const { id, gender, age_group, team_type, nation } = nationalTeam;

  return {
    id,
    name: formatNationalTeamName(nationalTeam),
    gender,
    ageGroup: age_group,
    teamType: team_type,
    nation: mapNationalityWithConfederationResponse(nation),
  };
}

export function mapNationalTeamSummaryResponse(
  nationalTeam: DbNationalTeamSummaryRpcRow,
): NationalTeamSummaryResponse {
  const {
    id,
    image,
    name,
    gender,
    age_group,
    team_type,
    squad_size,
    average_age,
    foreigners_amount,
    foreigners_percentage,
    confederation_id,
    confederation_image,
    confederation_name,
    total_market_value,
  } = nationalTeam;

  const confederation: ConfederationResponse = {
    id: confederation_id,
    imageUrl: getImageUrl(
      "confederation",
      STORAGE_BUCKETS.CONFEDERATIONS,
      confederation_image,
    ),
    name: confederation_name,
  };

  return {
    id,
    imageUrl: getImageUrl("nationality", STORAGE_BUCKETS.NATIONALITIES, image),
    name,
    gender,
    ageGroup: age_group,
    teamType: team_type,
    squadSize: squad_size,
    averageAge: average_age ?? null,
    foreignersAmount: foreigners_amount,
    foreignersPercentage: foreigners_percentage,
    confederation,
    totalMarketValue: formatEuroValue(total_market_value),
  };
}

// Helpers

export function mapNationalTeamResponse(
  nationalTeam: DbNationalTeamRow,
): NationalTeamResponse {
  const { id, gender, age_group, team_type, nation } = nationalTeam;

  return {
    id,
    imageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      nation.image,
    ),
    name: formatNationalTeamName(nationalTeam),
    gender,
    ageGroup: age_group,
    teamType: team_type,
  };
}

/**
 *
 * @param nationalTeam
 * @returns
 */
export function mapNationalTeamToWinnerResponse(
  nationalTeam: DbNationalTeamRow,
): CompetitionSeasonWinnerResponse {
  const { id, nation } = nationalTeam;

  return {
    id,
    imageUrl: getImageUrl(
      "nationality",
      STORAGE_BUCKETS.NATIONALITIES,
      nation.image,
    ),
    name: formatNationalTeamName(nationalTeam),
  };
}
