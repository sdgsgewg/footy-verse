import { useRouter } from "@/navigation";
import { useDeletePlayerNationalTeamCareer } from "./useDeletePlayerNationalTeamCareer";
import { PlayerNationalTeamCareerListItem } from "@/types/player-national-team-career";
import { PlayerLookupResponse } from "@/types/player";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function usePlayerNationalTeamCareerActions(
  playerLookup: PlayerLookupResponse,
) {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["player"]["dashboardRoute"];

  const deleteMutation = useDeletePlayerNationalTeamCareer(playerLookup.id);

  const handleCreate = () => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/national-team-careers/create`,
    );
  };

  const handleView = (nationalTeamId: string) => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/national-team-careers/${nationalTeamId}`,
    );
  };

  const handleEdit = (nationalTeamId: string) => {
    router.push(
      `${baseRoute}/${playerLookup.slug}/national-team-careers/${nationalTeamId}/edit`,
    );
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "playerNationalTeamCareer",
    deleteMutation,
    getVariables: (pntc: PlayerNationalTeamCareerListItem) => ({
      playerNationalTeamCareerId: pntc.id,
      data: pntc,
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
