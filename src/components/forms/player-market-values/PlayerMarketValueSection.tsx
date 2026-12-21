"use client";

import { useTranslations } from "next-intl";
import { Plus, Trash2, TrendingUp } from "lucide-react";

import { DateField, NumberField } from "../fields";
import FormSection from "../base/FormSection";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

export interface PlayerMarketValueSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  namePrefix?: string;
  minItems?: number;
  maxItems?: number;
}

/**
 * Mengambil nilai dari nested object berdasarkan dot-separated path.
 *
 * Contoh:
 * getNestedValue(values, "player.marketValues")
 */
function getNestedValue(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  obj: any,
  path: string,
) {
  return path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .reduce(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (current: any, key) => current?.[key],
      obj,
    );
}

export default function PlayerMarketValueSection({
  form,
  namePrefix,
  minItems = 0,
  maxItems,
}: PlayerMarketValueSectionProps) {
  const namespace = "dashboard.playerMarketValues.form";

  const tForm = useTranslations(namespace);
  const tLabels = useTranslations(`${namespace}.labels`);
  const tPlaceholders = useTranslations(`${namespace}.placeholders`);
  const tCommonActions = useTranslations("common.actions");

  const arrayFieldName = namePrefix
    ? `${namePrefix}.marketValues`
    : "marketValues";

  const today = new Date();
  const minCalendarDate = new Date(1900, 0);

  return (
    <form.Field name={arrayFieldName} mode="array">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {(field: any) => (
        <form.Subscribe
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          selector={(state: any) =>
            getNestedValue(state.values, arrayFieldName)
          }
        >
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {(marketValues: any[] | undefined) => {
            const items = marketValues ?? [];
            const itemCount = items.length;

            const canAdd = maxItems === undefined || itemCount < maxItems;

            const canRemove = itemCount > minItems;

            const isAllFieldsFilled = items.every(
              (item) =>
                item.date != null &&
                item.date !== "" &&
                item.market_value != null,
            );

            const handleAdd = () => {
              if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                return;
              }

              field.pushValue({
                date: "",
                market_value: null,
              });
            };

            const title =
              minItems > 0
                ? `${tForm("title")} (min ${minItems})`
                : `${tForm("title")} (optional)`;

            return (
              <FormSection
                title={title}
                description={
                  itemCount > 0 && !isAllFieldsFilled
                    ? tForm("addInstruction")
                    : undefined
                }
                action={
                  itemCount > 0 && (
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAdd}
                      disabled={!canAdd || !isAllFieldsFilled}
                      className="gap-1.5 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      {tCommonActions("add")}
                    </Button>
                  )
                }
              >
                {itemCount === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border/80 bg-muted/20 p-8 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-medium text-foreground">
                        {tForm("noData")}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {tForm("instruction")}
                      </p>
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
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
                    <Table>
                      <TableHeader className="bg-muted/50">
                        <TableRow>
                          <TableHead className="w-12 text-center font-semibold">
                            #
                          </TableHead>

                          <TableHead className="min-w-50 font-semibold">
                            {tLabels("date")}{" "}
                            <span className="text-destructive">*</span>
                          </TableHead>

                          <TableHead className="min-w-48 font-semibold">
                            {tLabels("marketValue")}{" "}
                            <span className="text-destructive">*</span>
                          </TableHead>

                          <TableHead className="w-16 text-center font-semibold" />
                        </TableRow>
                      </TableHeader>

                      <TableBody>
                        {Array.from({ length: itemCount }, (_, rowIndex) => (
                          <TableRow
                            key={rowIndex}
                            className="hover:bg-muted/30 transition-colors"
                          >
                            {/* Index */}
                            <TableCell className="align-top py-3 text-center">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                                {rowIndex + 1}
                              </span>
                            </TableCell>

                            {/* Date */}
                            <TableCell className="align-top py-3">
                              <form.Field
                                name={`${arrayFieldName}[${rowIndex}].date`}
                              >
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {(dateField: any) => (
                                  <DateField
                                    field={dateField}
                                    label={tLabels("date")}
                                    placeholder={tPlaceholders("date") || ""}
                                    startMonth={minCalendarDate}
                                    endMonth={today}
                                    maxDate={today}
                                    required
                                    hideLabel
                                  />
                                )}
                              </form.Field>
                            </TableCell>

                            {/* Market Value */}
                            <TableCell className="align-top py-3">
                              <form.Field
                                name={`${arrayFieldName}[${rowIndex}].market_value`}
                              >
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {(marketValueField: any) => (
                                  <NumberField
                                    field={marketValueField}
                                    label={tLabels("marketValue")}
                                    placeholder={
                                      tPlaceholders("marketValue") || ""
                                    }
                                    required
                                    hideLabel
                                  />
                                )}
                              </form.Field>
                            </TableCell>

                            {/* Actions */}
                            <TableCell className="align-top py-3 text-center">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                disabled={!canRemove}
                                onClick={() => field.removeValue(rowIndex)}
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                                title={tCommonActions("remove")}
                              >
                                <Trash2 className="h-4 w-4" />

                                <span className="sr-only">
                                  {tCommonActions("remove")}
                                </span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </FormSection>
            );
          }}
        </form.Subscribe>
      )}
    </form.Field>
  );
}
