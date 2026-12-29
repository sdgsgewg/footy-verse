import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { useDeletePositionCategory } from "./useDeletePositionCategory";
import { PositionCategoryListItem } from "@/types/position-category";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";

export function usePositionCategoryActions() {
  const router = useRouter();

  const deleteMutation = useDeletePositionCategory();

  const baseRoute = ENTITY_CONFIG["positionCategory"]["dashboardRoute"];

  const handleReorder = () => {
    router.push(`${baseRoute}/reorder`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "positionCategory",
    deleteMutation,
    getVariables: (positionCategory: PositionCategoryListItem) => ({
      id: positionCategory.id,
      data: positionCategory,
    }),
    getName: (positionCategory) => positionCategory.name,
  });

  return {
    handleReorder,
    handleDelete,
    getDeleteDescription,
  };
}
