import { useTranslations } from "next-intl";

export function useCommonTranslations() {
  const t = useTranslations();

  const tCommon = useTranslations("common");

  const tCommonActions = useTranslations("common.actions");

  const tCommonPages = useTranslations("common.pages");

  const tCommonPagination = useTranslations("common.pagination");

  const tCommonStates = useTranslations("common.states");

  const tCommonUi = useTranslations("common.ui");

  const tCommonTable = useTranslations("common.table");

  const tCommonTableColumns = useTranslations("common.table.columns");

  const tCommonLabels = useTranslations("common.form.labels");

  const tCommonPlaceholders = useTranslations("common.form.placeholders");

  const tEntities = useTranslations("entities");

  return {
    t,
    tCommon,
    tCommonActions,
    tCommonPages,
    tCommonPagination,
    tCommonStates,
    tCommonUi,
    tCommonTable,
    tCommonTableColumns,
    tCommonLabels,
    tCommonPlaceholders,
    tEntities,
  };
}
