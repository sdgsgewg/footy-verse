import { BaseForm } from "@/components/forms/base";
import { Button } from "@/components/ui/button";
import { useCommonTranslations } from "@/hooks/translations";
import { CrudListPageFormProps } from "@/types/crud";
import { Edit2, Plus, Save, X } from "lucide-react";

export default function CrudListPageForm({
  id,
  children,
  isDirty,
  isEditing,
  isSubmitting,
  buttonText,
  resetForm,
  canSubmit,
  onSubmit,
}: CrudListPageFormProps) {
  const { tCommonActions, tCommonUi } = useCommonTranslations();

  return (
    <div className="lg:col-span-4">
      <BaseForm
        id={id}
        isDirty={isDirty}
        onSubmit={onSubmit}
        wrapperClassName="bg-card border border-border/50 shadow-sm rounded-2xl overflow-hidden"
      >
        <div className="py-3 px-5 bg-muted/20 border-b border-border/50">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            {isEditing ? (
              <>
                <Edit2 className="w-4 h-4 text-primary" />
                {tCommonActions("edit")} {tCommonUi("entry")}
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 text-primary" />
                {tCommonActions("add")} {tCommonUi("entry")}
              </>
            )}
          </h2>
        </div>

        <div className="p-5 space-y-4">
          {children}

          <div className="flex gap-3 pt-4 border-t border-border/50">
            <Button
              type="submit"
              variant="default"
              size="lg"
              disabled={isSubmitting || !canSubmit}
              className="flex-1"
            >
              <Save className="w-4 h-4" />
              {buttonText}
            </Button>

            {isEditing && (
              <Button
                type="button"
                variant="muted"
                size="lg"
                onClick={resetForm}
                title={tCommonActions("cancel")}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </BaseForm>
    </div>
  );
}
