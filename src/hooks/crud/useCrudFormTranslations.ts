import { Entity } from "@/config/entities";
import { useTranslations } from "next-intl";

export function useCrudFormTranslations(entityKey?: Entity) {
  const getModifiedEntityKey = () => {
    if (!entityKey) return "";

    const entityKeyLastChar = entityKey.charAt(entityKey.length - 1);

    if (entityKeyLastChar === "y") {
      return entityKey.replace(entityKeyLastChar, "ie");
    }

    return entityKey;
  };

  const tForm = useTranslations(`dashboard.${getModifiedEntityKey()}s.form`);

  const tLabels = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.form.labels`,
  );
  const tPlaceholders = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.form.placeholders`,
  );

  const tCommonLabels = useTranslations("common.form.labels");

  const tCommonPlaceholders = useTranslations("common.form.placeholders");

  const tEntities = useTranslations("entities");
  const tCommon = useTranslations("common");

  return {
    tForm,
    tLabels,
    tPlaceholders,
    tCommonLabels,
    tCommonPlaceholders,
    tEntities,
    tCommon,
  };
}
