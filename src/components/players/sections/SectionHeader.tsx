import React from "react";
import { Button } from "../../ui/button";
import { useTranslations } from "next-intl";
import { Edit, Plus } from "lucide-react";

interface Props {
  title: string;
  onAdd?: () => void;
  onUpsert?: () => void;
}

const SectionHeader = ({ title, onAdd, onUpsert }: Props) => {
  const tCommonActions = useTranslations("common.actions");

  return (
    <div className="flex items-center justify-between bg-foreground/80 px-4 py-2 uppercase mb-1">
      <p className="text-start text-primary-foreground text-xl font-bold">
        {title}
      </p>
      {onAdd && (
        <Button
          variant="default"
          size="sm"
          onClick={onAdd}
          className="flex items-center gap-1"
        >
          <Plus />
          {tCommonActions("add")}
        </Button>
      )}
      {onUpsert && (
        <Button
          variant="default"
          size="sm"
          onClick={onUpsert}
          className="flex items-center gap-1"
        >
          <Edit />
          {tCommonActions("upsert")}
        </Button>
      )}
    </div>
  );
};

export default SectionHeader;
