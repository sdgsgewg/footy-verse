import { ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import FormSection from "../base/FormSection";
import { useCommonTranslations } from "@/hooks/translations";

interface DynamicTableSectionProps {
  title: string;
  noData: string;

  itemCount: number;

  minItems?: number;
  maxItems?: number;

  canAdd?: boolean;

  header: ReactNode;

  onAdd: () => void;
  onRemove: (index: number) => void;

  children: (index: number) => ReactNode;

  getCanRemove?: (index: number) => boolean;
  getRowClassName?: (index: number) => string | undefined;
}

export default function DynamicTableSection({
  title,
  noData,
  itemCount,
  minItems = 0,
  maxItems,
  canAdd = true,
  header,
  onAdd,
  onRemove,
  children,
  getCanRemove,
  getRowClassName,
}: DynamicTableSectionProps) {
  const { tCommonActions } = useCommonTranslations();

  const canAddMore = canAdd && (maxItems === undefined || itemCount < maxItems);

  const canRemove = itemCount > minItems;

  const modifiedTitle =
    minItems > 0 ? `${title} (min ${minItems})` : `${title} (optional)`;

  return (
    <FormSection
      title={modifiedTitle}
      action={
        itemCount > 0 && (
          <Button
            type="button"
            size="sm"
            onClick={onAdd}
            disabled={!canAddMore}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            {tCommonActions("add")}
          </Button>
        )
      }
    >
      {itemCount === 0 ? (
        <div className="rounded-xl border border-dashed p-6 text-center">
          {noData}
          {canAddMore && (
            <div className="mt-4">
              <Button type="button" onClick={onAdd}>
                <Plus className="mr-2 h-4 w-4" />
                {tCommonActions("add")}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-12 text-center font-semibold">
                  #
                </TableHead>

                {header}

                <TableHead className="w-16 text-center font-semibold" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {Array.from({ length: itemCount }, (_, index) => {
                const showRemove = canRemove && (getCanRemove?.(index) ?? true);

                return (
                  <TableRow
                    key={index}
                    className={`transition-colors hover:bg-muted/30 ${getRowClassName?.(index) ?? ""}`}
                  >
                    {/* Index */}
                    <TableCell className="align-top py-3 text-center">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                        {index + 1}
                      </span>
                    </TableCell>

                    {children(index)}

                    {/* Actions */}
                    <TableCell className="text-center align-top py-3">
                      {showRemove && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => onRemove(index)}
                          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          title={tCommonActions("remove")}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">
                            {tCommonActions("remove")}
                          </span>
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </FormSection>
  );
}
