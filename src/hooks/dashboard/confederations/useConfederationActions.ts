import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { useDeleteConfederation } from "./useDeleteConfederation";
import { ConfederationListItem } from "@/types/confederation";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function useConfederationActions() {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["confederation"]["dashboardRoute"];

  const deleteMutation = useDeleteConfederation();

  const handleCreate = () => {
    router.push(`${ROUTES.DASHBOARD.CONTENT.CONFEDERATIONS.CREATE}`);
  };

  const handleView = (Confederation: ConfederationListItem) => {
    router.push(`${baseRoute}/${Confederation.slug}`);
  };

  const handleEdit = (Confederation: ConfederationListItem) => {
    router.push(`${baseRoute}/${Confederation.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "confederation",
    deleteMutation,
    getVariables: (confederation: ConfederationListItem) => ({
      id: confederation.id,
      data: confederation,
    }),
    getName: (nationality) => nationality.name,
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
