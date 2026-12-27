import { Entity } from "@/config/entities";
import { useTranslations } from "next-intl";

export function useDashboardTranslations(entityKey?: Entity) {
  const getModifiedEntityKey = () => {
    if (!entityKey) return "";

    const entityKeyLastChar = entityKey.charAt(entityKey.length - 1);

    if (entityKeyLastChar === "y") {
      return entityKey.replace(entityKeyLastChar, "ie");
    }

    return entityKey;
  };

  const tTable = useTranslations(`dashboard.${getModifiedEntityKey()}s.table`);

  const tTableColumns = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.table.columns`,
  );

  const tForm = useTranslations(`dashboard.${getModifiedEntityKey()}s.form`);

  const tLabels = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.form.labels`,
  );
  const tPlaceholders = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.form.placeholders`,
  );

  const tFilterFormLabels = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.filter.form.labels`,
  );
  const tFilterFormPlaceholders = useTranslations(
    `dashboard.${getModifiedEntityKey()}s.filter.form.placeholders`,
  );

  return {
    tTable,
    tTableColumns,
    tForm,
    tLabels,
    tPlaceholders,
    tFilterFormLabels,
    tFilterFormPlaceholders,
  };
}
