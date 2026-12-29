import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { useDeleteCompetitionCategory } from "./useDeleteCompetitionCategory";
import { CompetitionCategoryListItem } from "@/types/competition-category";

export function useCompetitionCategoryActions() {
  const deleteMutation = useDeleteCompetitionCategory();

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "competitionCategory",
    deleteMutation,
    getVariables: (competitionCategory: CompetitionCategoryListItem) => ({
      id: competitionCategory.id,
      data: competitionCategory,
    }),
    getName: (competitionCategory) => competitionCategory.name,
  });

  return {
    handleDelete,
    getDeleteDescription,
  };
}
