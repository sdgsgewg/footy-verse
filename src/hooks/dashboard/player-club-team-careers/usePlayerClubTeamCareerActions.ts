import { useRouter } from "@/navigation";
import { useDeletePlayerClubTeamCareer } from "./useDeletePlayerClubTeamCareer";
import { PlayerClubTeamCareerListItem } from "@/types/player-club-team-career";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { PlayerLookupResponse } from "@/types/player";
import { ENTITY_CONFIG } from "@/config/entities";

export function usePlayerClubTeamCareerActions(
  playerLookup: PlayerLookupResponse,
) {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["player"]["dashboardRoute"];

  const clubTeamCareerBaseRoute = "club-team-careers";

  const deleteMutation = useDeletePlayerClubTeamCareer(playerLookup.id);

  const handleCreate = () => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/${clubTeamCareerBaseRoute}/create`,
    );
  };

  const handleView = (playerClubTeamCareerId: string) => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/${clubTeamCareerBaseRoute}/${playerClubTeamCareerId}`,
    );
  };

  const handleEdit = (playerClubTeamCareerId: string) => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/${clubTeamCareerBaseRoute}/${playerClubTeamCareerId}/edit`,
    );
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "playerClubTeamCareer",
    deleteMutation,
    getVariables: (pcc: PlayerClubTeamCareerListItem) => ({
      playerClubTeamCareerId: pcc.id,
      data: pcc,
    }),
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
