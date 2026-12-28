import { Button } from "@/components/ui/button";
import { useCommonTranslations } from "@/hooks/translations";
import { Plus } from "lucide-react";

interface Props {
  title: string;
  onAdd?: () => void;
}

const SubsectionHeader = ({ title, onAdd }: Props) => {
  const { tCommonActions } = useCommonTranslations();

  return (
    <div className="flex items-center justify-between bg-foreground/60 px-4 py-1">
      <p className="text-start text-primary-foreground text-base font-bold">
        {title}
      </p>

      {onAdd && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onAdd}
          className="flex items-center gap-0.5"
        >
          <Plus />
          {tCommonActions("add")}
        </Button>
      )}
    </div>
  );
};

export default SubsectionHeader;
