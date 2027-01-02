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
import EmptyFormState from "./EmptyFormState";
import { Translate } from "@/types/translate";

interface DynamicTableSectionProps {
  tForm: Translate;

  itemCount: number;

  loading?: boolean;
  skeletonRows?: number;
  columnCount: number;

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
  tForm,
  itemCount,
  loading = false,
  skeletonRows = 3,
  columnCount,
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

  const getModifiedTitle = () => {
    if (!minItems) {
      return `${tForm("title")} (optional)`;
    }

    return minItems > 0
      ? `${tForm("title")} (min ${minItems})`
      : `${tForm("title")} (optional)`;
  };

  return (
    <FormSection
      title={getModifiedTitle()}
      action={
        !loading &&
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
      {loading ? (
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
              {Array.from({ length: skeletonRows }, (_, index) => (
                <TableRow key={index}>
                  {Array.from({ length: columnCount + 2 }, (_, cellIndex) => (
                    <TableCell key={cellIndex} className="align-top py-4">
                      <div className="h-4 w-full animate-pulse rounded-md bg-muted" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : itemCount === 0 ? (
        <EmptyFormState tForm={tForm} canAdd={canAddMore} handleAdd={onAdd} />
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
