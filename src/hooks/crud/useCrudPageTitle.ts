import { Entity } from "@/config/entities";
import { CrudAction } from "@/types/crud";
import { useCommonTranslations } from "../translations";

export function useCrudPageTitle() {
  const { tCommonPages, tEntities } = useCommonTranslations();

  function getTitle(
    action: "list" | Exclude<CrudAction, "delete">,
    entity: Entity,
    entityName = "",
  ) {
    return tCommonPages(`${action}.title`, {
      entity: tEntities(entity),
      entityName: entityName.trim().length > 0 ? `(${entityName})` : entityName,
    });
  }

  function getSubtitle(
    action: "list" | Exclude<CrudAction, "delete">,
    entity: Entity,
  ) {
    return tCommonPages(`${action}.subtitle`, {
      entity: tEntities(entity),
    });
  }

  return {
    getTitle,
    getSubtitle,
  };
}
