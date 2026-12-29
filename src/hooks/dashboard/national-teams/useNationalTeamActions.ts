import { useRouter } from "@/navigation";
import { useDeleteNationalTeam } from "./useDeleteNationalTeam";
import { NationalityLookupResponse } from "@/types/nationality";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { NationalTeamListItem } from "@/types/national-team";
import { ENTITY_CONFIG } from "@/config/entities";

export function useNationalTeamActions(
  nationalityLookup: NationalityLookupResponse,
) {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["nationality"]["dashboardRoute"];

  const deleteMutation = useDeleteNationalTeam(nationalityLookup.id);

  const handleView = (teamId: string) => {
    router.push(`${baseRoute}/${nationalityLookup.slug}/teams/${teamId}`);
  };

  const handleUpsert = () => {
    router.push(`${baseRoute}/${nationalityLookup.slug}/teams/modify`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "nationalTeam",
    deleteMutation,
    getVariables: (team: NationalTeamListItem) => ({
      teamId: team.id,
      data: team,
    }),
    getName: (team) => team.name,
  });

  return {
    handleView,
    handleUpsert,
    handleDelete,
    getDeleteDescription,
  };
}
