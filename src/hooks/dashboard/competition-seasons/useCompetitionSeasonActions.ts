import { useRouter } from "@/navigation";
import { useDeleteCompetitionSeason } from "./useDeleteCompetitionSeason";
import { CompetitionSeasonListItem } from "@/types/competition-season";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { CompetitionLookupResponse } from "@/types/competition";
import { ENTITY_CONFIG } from "@/config/entities";

export function useCompetitionSeasonActions(
  competitionLookup: CompetitionLookupResponse,
) {
  const router = useRouter();

  const baseRoute = ENTITY_CONFIG["competition"]["dashboardRoute"];

  const deleteMutation = useDeleteCompetitionSeason(competitionLookup.id);

  const handleCreate = () => {
    router.push(`${baseRoute}/${competitionLookup.slug}/seasons/create`);
  };

  const handleView = (competitionSeasonId: string) => {
    router.push(
      `${baseRoute}/${competitionLookup.slug}/seasons/${competitionSeasonId}`,
    );
  };

  const handleEdit = (competitionSeasonId: string) => {
    router.push(
      `${baseRoute}/${competitionLookup.slug}/seasons/${competitionSeasonId}/edit`,
    );
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "competitionSeason",
    deleteMutation,
    getVariables: (competitionSeason: CompetitionSeasonListItem) => ({
      competitionSeasonId: competitionSeason.id,
      data: competitionSeason,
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
