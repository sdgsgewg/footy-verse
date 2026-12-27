import React from "react";
import { Button } from "@/components/ui/button";
import { Pencil, Plus, Save } from "lucide-react";
import { FormMode } from "@/types/form";
import { useCommonTranslations } from "@/hooks/translations";

interface Props {
  loading?: boolean;
  mode: FormMode;
  canSubmit: boolean;
  onSubmit?: () => void;
}

const FormHeader = ({ loading = false, mode, canSubmit, onSubmit }: Props) => {
  const { tCommonActions, tCommonStates, tCommonUi } = useCommonTranslations();

  const buttonText = loading ? tCommonStates("saving") : tCommonActions("save");

  const handleSubmit = () => {
    if (!onSubmit) return;
    onSubmit();
  };

  return (
    <div className="flex flex-row items-center justify-between px-6 py-4 bg-muted/20 border-b border-border/50">
      <div className="flex items-center gap-2">
        {mode === "create" ? (
          <>
            <Plus className="w-4 h-4" />
            {tCommonActions("add")} {tCommonUi("entry")}
          </>
        ) : mode === "edit" ? (
          <>
            <Pencil className="w-4 h-4" />
            {tCommonActions("edit")} {tCommonUi("entry")}
          </>
        ) : (
          <>
            <Pencil className="w-4 h-4" />
            {tCommonActions("upsert")} {tCommonUi("entry")}
          </>
        )}
      </div>

      <div className="">
        <Button
          variant="default"
          type="submit"
          size="lg"
          disabled={loading || !canSubmit}
          className="flex-1"
          onClick={handleSubmit}
        >
          <Save className="w-4 h-4" />
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default FormHeader;
