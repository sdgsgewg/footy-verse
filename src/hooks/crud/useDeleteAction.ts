import { Entity } from "@/config/entities";
import { useCommonTranslations } from "../translations";

interface UseDeleteActionOptions<TItem, TVariables> {
  entity: Entity;

  deleteMutation: {
    mutateAsync: (variables: TVariables) => Promise<unknown>;
  };

  getVariables: (item: TItem) => TVariables;
  getName?: (item: TItem) => string | null | undefined;
}

export function useDeleteAction<TItem extends { id: string }, TVariables>({
  entity,
  deleteMutation,
  getVariables,
  getName,
}: UseDeleteActionOptions<TItem, TVariables>) {
  const { tCommon, tEntities } = useCommonTranslations();

  const handleDelete = async (item: TItem) => {
    await deleteMutation.mutateAsync(getVariables(item));
  };

  const getDeleteDescription = (item: TItem) => {
    const name = getName?.(item);
    const entityLabel = tEntities(entity);

    return name
      ? tCommon("crud.delete.descriptionWithName", {
          entity: entityLabel,
          name,
        })
      : tCommon("crud.delete.description", {
          entity: entityLabel,
        });
  };

  return {
    handleDelete,
    getDeleteDescription,
  };
}
