import { useTranslations } from "next-intl";
import { useRouter } from "@/navigation";
import { useDeleteNationalTeam } from "./useDeleteNationalTeam";
import { NationalityLookupResponse } from "@/types/nationality";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { NationalTeamListItem } from "@/types/national-team";
import { ENTITY_CONFIG } from "@/config/entities";

export function useNationalTeamActions(
  nationalityLookup: NationalityLookupResponse,
) {
  const tEntities = useTranslations("entities");

  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["nationality"]["dashboardRoute"];

  const deleteMutation = useDeleteNationalTeam(nationalityLookup.id);

  const handleView = (teamId: string) => {
    router.push(`${baseRoute}/${nationalityLookup.slug}/teams/${teamId}`);
  };

  const handleUpsert = () => {
    router.push(`${baseRoute}/${nationalityLookup.slug}/teams/modify`);
  };

  const handleDelete = useDeleteAction({
    deleteMutation,
    entity: tEntities("nationalTeam"),
    getVariables: (team: NationalTeamListItem) => ({
      teamId: team.id,
      data: team,
    }),
  });

  return {
    handleView,
    handleUpsert,
    handleDelete,
  };
}
