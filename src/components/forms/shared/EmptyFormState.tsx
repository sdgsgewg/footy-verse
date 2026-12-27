import { Button } from "@/components/ui/button";
import { useCommonTranslations } from "@/hooks/translations";
import { Translate } from "@/types/translate";
import { Hash, LucideIcon, Plus } from "lucide-react";

interface Props {
  tForm: Translate;
  icon?: LucideIcon;
  canAdd: boolean;
  handleAdd: () => void;
}

const EmptyFormState = ({
  tForm,
  icon: Icon = Hash,
  canAdd,
  handleAdd,
}: Props) => {
  const { tCommonActions } = useCommonTranslations();

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/20 p-8 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">{tForm("noData")}</p>

        <p className="text-xs text-muted-foreground">{tForm("instruction")}</p>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleAdd}
        disabled={!canAdd}
        className="mt-2 gap-1.5 cursor-pointer"
      >
        <Plus className="h-4 w-4" />
        {tCommonActions("add")}
      </Button>
    </div>
  );
};

export default EmptyFormState;
