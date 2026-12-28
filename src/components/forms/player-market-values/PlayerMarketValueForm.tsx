"use client";

import {
  PlayerMarketValueEditResponse,
  UpsertPlayerMarketValueInput,
} from "@/types/player-market-value";

import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import FormContentWrapper from "../base/FormContentWrapper";

import { usePlayerMarketValueForm } from "@/hooks/dashboard/player-market-values";
import { useCrudFormState } from "@/hooks/crud";
import { DynamicTableSection, FormTableHead } from "../shared";
import { TableCell } from "@/components/ui/table";
import { getMinDate } from "@/lib/utils/date";
import { DateField, NumberField } from "../fields";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerMarketValues?: PlayerMarketValueEditResponse[];
  loading?: boolean;
  isInitialLoading?: boolean;
  disableGuard?: boolean;
  onSubmit: (payload: UpsertPlayerMarketValueInput) => void;
}

const PlayerMarketValueForm = ({
  playerMarketValues,
  loading = false,
  isInitialLoading = false,
  disableGuard = false,
  onSubmit,
}: Props) => {
  const { tForm, tLabels, tPlaceholders } =
    useDashboardTranslations("playerMarketValue");

  const arrayFieldName = "marketValues";

  const form = usePlayerMarketValueForm({ playerMarketValues, onSubmit });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  const today = new Date();
  const minCalendarDate = new Date(1900, 0);

  return (
    <FormWrapper isDirty={isDirty} disableGuard={disableGuard}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit();
        }}
      >
        <FormHeader loading={loading} mode="upsert" canSubmit={canSubmit} />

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

                        const minDate = getMinDate(
                          previousDate,
                          minCalendarDate,
                        );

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
      </form>
    </FormWrapper>
  );
};

export default PlayerMarketValueForm;
