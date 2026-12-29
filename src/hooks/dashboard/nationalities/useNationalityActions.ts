import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { NationalityListItem } from "@/types/nationality";
import { useDeleteNationality } from "./useDeleteNationality";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function useNationalityActions() {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["nationality"]["dashboardRoute"];

  const deleteMutation = useDeleteNationality();

  const handleCreate = () => {
    router.push(`${ROUTES.DASHBOARD.CONTENT.NATIONALITIES.CREATE}`);
  };

  const handleView = (nation: NationalityListItem) => {
    router.push(`${baseRoute}/${nation.slug}`);
  };

  const handleEdit = (nation: NationalityListItem) => {
    router.push(`${baseRoute}/${nation.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "nationality",
    deleteMutation,
    getVariables: (nation: NationalityListItem) => ({
      id: nation.id,
      data: nation,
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
