import { ClubLookupResponse } from "@/types/club";
import { useCrudMutation } from "../useCrudMutation";
import { upsertClubTeams } from "@/lib/api/club-team";
import { clubTeamKeys } from "@/lib/react-query/keys";
import { UpsertClubTeamsInput } from "@/types/club-team";

interface UpsertClubTeamsPayload {
  data: UpsertClubTeamsInput;
}

export function useUpsertClubTeams(clubLookup: ClubLookupResponse) {
  return useCrudMutation<UpsertClubTeamsPayload>({
    mutationFn: ({ data }) => upsertClubTeams(clubLookup.id, data),

    invalidateQueries: [
      { queryKey: clubTeamKeys.list({ clubId: clubLookup.id }) },
      { queryKey: clubTeamKeys.options() },
      { queryKey: clubTeamKeys.edit(clubLookup.id) },
      { queryKey: clubTeamKeys.details() },
      { queryKey: clubTeamKeys.summaries() },
    ],

    entityKey: "clubTeam",

    action: "upsert",
  });
}
