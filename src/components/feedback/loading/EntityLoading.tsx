import PageLoading from "./PageLoading";
import { Entity } from "@/config/entities";
import { useCommonTranslations } from "@/hooks/translations";

interface Props {
  entity: Entity;
}

export default function EntityLoading({ entity }: Props) {
  const { tCommonStates, tEntities } = useCommonTranslations();

  return (
    <PageLoading
      message={tCommonStates("loadingEntity", {
        entity: tEntities(entity).toLowerCase(),
      })}
    />
  );
}
