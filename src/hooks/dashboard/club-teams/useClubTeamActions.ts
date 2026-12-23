import { useTranslations } from "next-intl";
import { useRouter } from "@/navigation";
import { useDeleteClubTeam } from "./useDeleteClubTeam";
import { ClubLookupResponse } from "@/types/club";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ClubTeamListItem } from "@/types/club-team";
import { ENTITY_CONFIG } from "@/config/entities";

export function useClubTeamActions(clubLookup: ClubLookupResponse) {
  const tEntities = useTranslations("entities");

  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["club"]["dashboardRoute"];

  const deleteMutation = useDeleteClubTeam(clubLookup.id);

  const handleView = (teamId: string) => {
    router.push(`${baseRoute}/${clubLookup.slug}/teams/${teamId}`);
  };

  const handleUpsert = () => {
    router.push(`${baseRoute}/${clubLookup.slug}/teams/modify`);
  };

  const handleDelete = useDeleteAction({
    deleteMutation,
    entity: tEntities("clubTeam"),
    getVariables: (team: ClubTeamListItem) => ({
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
