import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { useDeleteCompetition } from "./useDeleteCompetition";
import { CompetitionListItem } from "@/types/competition";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { ENTITY_CONFIG } from "@/config/entities";

export function useCompetitionActions() {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["competition"]["dashboardRoute"];

  const deleteMutation = useDeleteCompetition();

  const handleCreate = () => {
    router.push(`${ROUTES.DASHBOARD.CONTENT.COMPETITIONS.CREATE}`);
  };

  const handleView = (competition: CompetitionListItem) => {
    router.push(`${baseRoute}/${competition.slug}`);
  };

  const handleEdit = (competition: CompetitionListItem) => {
    router.push(`${baseRoute}/${competition.slug}/edit`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "competition",
    deleteMutation,
    getVariables: (competition: CompetitionListItem) => ({
      id: competition.id,
      data: competition,
    }),
    getName: (competition) => competition.name,
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
