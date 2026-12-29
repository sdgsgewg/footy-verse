import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { useDeletePosition } from "./useDeletePosition";
import { PositionListItem } from "@/types/position";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function usePositionActions() {
  const router = useRouter();

  const deleteMutation = useDeletePosition();

  const baseRoute = ENTITY_CONFIG["position"]["dashboardRoute"];

  const handleCreate = () => {
    router.push(ROUTES.DASHBOARD.CONTENT.POSITIONS.CREATE);
  };

  const handleReorder = () => {
    router.push(`${baseRoute}/reorder`);
  };

  const handleView = (position: PositionListItem) => {
    router.push(`${baseRoute}/${position.slug}`);
  };

  const handleEdit = (position: PositionListItem) => {
    router.push(`${baseRoute}/${position.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "position",
    deleteMutation,
    getVariables: (position: PositionListItem) => ({
      id: position.id,
      data: position,
    }),
    getName: (position) => position.name,
  });

  return {
    handleCreate,
    handleReorder,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
