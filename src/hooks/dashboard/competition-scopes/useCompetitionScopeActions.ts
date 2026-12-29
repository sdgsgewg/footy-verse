import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { CompetitionScopeListItem } from "@/types/competition-scope";
import { useDeleteCompetitionScope } from "./useDeleteCompetitionScope";

export function useCompetitionScopeActions() {
  const deleteMutation = useDeleteCompetitionScope();

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "competitionScope",
    deleteMutation,
    getVariables: (competitionScope: CompetitionScopeListItem) => ({
      id: competitionScope.id,
      data: competitionScope,
    }),
    getName: (competitionScope) => competitionScope.name,
  });

  return {
    handleDelete,
    getDeleteDescription,
  };
}
