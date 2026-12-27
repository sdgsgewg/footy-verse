import { useCommonTranslations } from "@/hooks/translations";
import { ActionRowProps, DataRow } from "@/types/table";
import { Edit2, Trash2, View } from "lucide-react";

export function ActionRow<T extends DataRow>({
  item,
  onView,
  onEdit,
  onDelete,
}: ActionRowProps<T>) {
  const { tCommonActions } = useCommonTranslations();

  return (
    <>
      {onView && (
        <button
          onClick={() => onView(item)}
          className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors cursor-pointer"
          title={tCommonActions("view")}
        >
          <View className="w-4 h-4" />
        </button>
      )}

      {onEdit && (
        <button
          onClick={() => onEdit(item)}
          className="p-2 text-yellow-500 hover:bg-yellow-500/10 rounded-lg transition-colors cursor-pointer"
          title={tCommonActions("edit")}
        >
          <Edit2 className="w-4 h-4" />
        </button>
      )}

      {onDelete && (
        <button
          onClick={() => onDelete(item)}
          className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors cursor-pointer"
          title={tCommonActions("delete")}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
