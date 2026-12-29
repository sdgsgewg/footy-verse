import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { useDeleteRegion } from "./useDeleteRegion";
import { RegionListItem } from "@/types/region";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function useRegionActions() {
  const router = useRouter();

  const deleteMutation = useDeleteRegion();

  const baseRoute = ENTITY_CONFIG["region"]["dashboardRoute"];

  const handleCreate = () => {
    router.push(`${ROUTES.DASHBOARD.CONTENT.REGIONS.CREATE}`);
  };

  const handleView = (region: RegionListItem) => {
    router.push(`${baseRoute}/${region.slug}`);
  };

  const handleEdit = (region: RegionListItem) => {
    router.push(`${baseRoute}/${region.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "region",
    deleteMutation,
    getVariables: (region: RegionListItem) => ({
      id: region.id,
      data: region,
    }),
    getName: (region) => region.name,
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
