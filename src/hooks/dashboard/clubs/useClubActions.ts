import { useDeleteClub } from "./useDeleteClub";
import { ROUTES } from "@/constants/routes";
import { ClubListItem } from "@/types/club";
import { useRouter } from "@/navigation";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function useClubActions() {
  const router = useRouter();

  const deleteMutation = useDeleteClub();

  const baseRoute = ENTITY_CONFIG["club"]["dashboardRoute"];

  const handleCreate = () => {
    router.push(`${ROUTES.DASHBOARD.CONTENT.CLUBS.CREATE}`);
  };

  const handleView = (club: ClubListItem) => {
    router.push(`${baseRoute}/${club.slug}`);
  };

  const handleEdit = (club: ClubListItem) => {
    router.push(`${baseRoute}/${club.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "club",
    deleteMutation,
    getVariables: (club: ClubListItem) => ({
      id: club.id,
      data: club,
    }),
    getName: (club) => club.shortName,
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
