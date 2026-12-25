import { NationalityLookupResponse } from "@/types/nationality";
import { useCrudMutation } from "../useCrudMutation";
import { upsertNationalTeams } from "@/lib/api/national-team";
import { nationalTeamKeys } from "@/lib/react-query/keys";
import { UpsertNationalTeamsInput } from "@/types/national-team";

interface UpsertNationalTeamsPayload {
  data: UpsertNationalTeamsInput;
}

export function useUpsertNationalTeams(
  nationalityLookup: NationalityLookupResponse,
) {
  return useCrudMutation<UpsertNationalTeamsPayload>({
    mutationFn: ({ data }) => upsertNationalTeams(nationalityLookup.id, data),

    invalidateQueries: [
      { queryKey: nationalTeamKeys.list({ nationId: nationalityLookup.id }) },
      { queryKey: nationalTeamKeys.options() },
      { queryKey: nationalTeamKeys.edit(nationalityLookup.id) },
      { queryKey: nationalTeamKeys.details() },
      { queryKey: nationalTeamKeys.summaries() },
    ],

    entityKey: "nationalTeam",

    action: "upsert",
  });
}
