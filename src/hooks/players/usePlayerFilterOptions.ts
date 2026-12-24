import { useClubTeamOptions } from "../club-teams";
import { usePositionOptions } from "../dashboard/positions";
import { useNationalityOptions } from "../nationalities";

export function usePlayerFilterOptions() {
  const { positionOptions, loading: isPositionOptionsLoading } =
    usePositionOptions();

  const { nationalityOptions, loading: isNationalityOptionsLoading } =
    useNationalityOptions();

  const { clubTeamOptions, loading: isClubTeamOptionsLoading } =
    useClubTeamOptions();

  return {
    positionOptions,
    nationalityOptions,
    clubTeamOptions: clubTeamOptions,

    loading: {
      position: isPositionOptionsLoading,
      nationality: isNationalityOptionsLoading,
      clubTeam: isClubTeamOptionsLoading,
    },
  };
}
