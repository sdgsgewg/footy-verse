"use client";

import { PlayerMarketValueForm as PlayerMarketValueFormApi } from "@/hooks/dashboard/player-market-values";

import { TableCell } from "@/components/ui/table";
import { DynamicTableSection, FormTableHead } from "../shared";
import { useDashboardTranslations } from "@/hooks/translations";
import { BaseForm, FormContentWrapper } from "../base";
import { getMinDate } from "@/lib/utils/date";
import { DateField, NumberField } from "../fields";

interface Props {
  form: PlayerMarketValueFormApi;
  formId: string;
  isInitialLoading?: boolean;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const PlayerMarketValueForm = ({
  form,
  formId,
  isInitialLoading = false,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const { tForm, tLabels, tPlaceholders } =
    useDashboardTranslations("playerMarketValue");

  const arrayFieldName = "marketValues";

  const today = new Date();
  const minCalendarDate = new Date(1900, 0);

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormContentWrapper className="space-y-5">
        <form.Field name={arrayFieldName} mode="array">
          {(field) => (
            <form.Subscribe selector={(state) => state.values.marketValues}>
              {(marketValues) => {
                const items = marketValues ?? [];
                const itemCount = items.length;

                const minItems = undefined;
                const maxItems = undefined;

                const canAdd = maxItems === undefined || itemCount < maxItems;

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
                    id: null,
                    date: "",
                    market_value: null,
                  });
                };

                return (
                  <DynamicTableSection
                    tForm={tForm}
                    itemCount={itemCount}
                    loading={isInitialLoading}
                    columnCount={2}
                    minItems={minItems}
                    maxItems={maxItems}
                    canAdd={isAllFieldsFilled}
                    onAdd={handleAdd}
                    onRemove={(index) => field.removeValue(index)}
                    header={
                      <>
                        <FormTableHead
                          label={tLabels("date")}
                          required
                          className="min-w-50"
                        />

                        <FormTableHead
                          label={tLabels("marketValue")}
                          required
                          className="min-w-48"
                        />
                      </>
                    }
                  >
                    {(rowIndex) => {
                      const previousDate = items[rowIndex - 1]?.date;

                      const minDate = getMinDate(previousDate, minCalendarDate);

                      return (
                        <>
                          {/* Date */}
                          <TableCell className="align-top py-3">
                            <form.Field
                              name={`${arrayFieldName}[${rowIndex}].date`}
                            >
                              {(dateField) => (
                                <DateField
                                  field={dateField}
                                  label={tLabels("date")}
                                  placeholder={tPlaceholders("date") || ""}
                                  startMonth={minCalendarDate}
                                  endMonth={today}
                                  minDate={minDate}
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
                              {(marketValueField) => (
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
                        </>
                      );
                    }}
                  </DynamicTableSection>
                );
              }}
            </form.Subscribe>
          )}
        </form.Field>
      </FormContentWrapper>
    </BaseForm>
  );
};

export default PlayerMarketValueForm;
