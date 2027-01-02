"use client";

import { useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";
import { addDays, subDays } from "date-fns";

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
import { parseDateString } from "@/lib/utils/date";
import EmptyFormState from "./EmptyFormState";
import { useCommonTranslations } from "@/hooks/translations";
import { withFieldGroup } from "@/lib/forms/form-hook";

type ShirtNumberGroupItem = {
  shirt_number: number | null;
  start_date: string;
  end_date?: string | null;
};

type PlayerShirtNumberGroupValues = {
  career: {
    joined_at?: string | null;
    left_at?: string | null;
  };
  shirt_numbers?: ShirtNumberGroupItem[];
};

const defaultValues: PlayerShirtNumberGroupValues = {
  career: {
    joined_at: null,
    left_at: null,
  },
  shirt_numbers: [],
};

export interface PlayerShirtNumberSectionProps {
  minItems?: number;
  maxItems?: number;
  entityType?: "nationalTeam" | "clubTeam";
}

const PlayerShirtNumberSection = withFieldGroup({
  defaultValues,
  props: {} as PlayerShirtNumberSectionProps,
  render: function Render({ group, minItems = 0, maxItems, entityType }) {
    const namespace =
      entityType === "clubTeam"
        ? "dashboard.playerClubTeamCareers.form"
        : "dashboard.playerNationalTeamCareers.form";

    const tForm = useTranslations(`${namespace}.shirtNumbers`);
    const tLabels = useTranslations(`${namespace}.labels.shirtNumbers`);
    const tPlaceholders = useTranslations(
      `${namespace}.placeholders.shirtNumbers`,
    );
    const { tCommonActions } = useCommonTranslations();

    return (
      <group.Field name="shirt_numbers" mode="array">
        {(field) => (
          <group.Subscribe selector={(state) => state.values.shirt_numbers}>
            {(shirtNumbers) => {
              const items = shirtNumbers ?? [];
              const itemCount = items.length;

              const canAdd = maxItems === undefined || itemCount < maxItems;
              const canRemove = itemCount > minItems;

              const isAllFieldsFilled = items.every((item) => {
                return (
                  item.shirt_number != null &&
                  item.start_date != null &&
                  item.start_date !== "" &&
                  item.end_date != null &&
                  item.end_date !== ""
                );
              });

              const handleAdd = () => {
                if (!canAdd || !isAllFieldsFilled) {
                  return;
                }

                const joinedAt = group.getFieldValue("career.joined_at");

                field.pushValue({
                  shirt_number: null,
                  start_date: itemCount === 0 ? (joinedAt ?? "") : "",
                  end_date: "",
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
                    <EmptyFormState
                      tForm={tForm}
                      canAdd={canAdd}
                      handleAdd={handleAdd}
                    />
                  ) : (
                    <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
                      <Table>
                        <TableHeader className="bg-muted/50">
                          <TableRow>
                            <TableHead className="w-12 text-center font-semibold">
                              #
                            </TableHead>

                            <TableHead className="min-w-40 font-semibold">
                              {tLabels("shirtNumber")}{" "}
                              <span className="text-destructive">*</span>
                            </TableHead>

                            <TableHead className="min-w-50 font-semibold">
                              {tLabels("startDate")}{" "}
                              <span className="text-destructive">*</span>
                            </TableHead>

                            <TableHead className="min-w-50 font-semibold">
                              {tLabels("endDate")}
                            </TableHead>

                            <TableHead className="w-16 text-center font-semibold" />
                          </TableRow>
                        </TableHeader>

                        <TableBody>
                          {Array.from({ length: itemCount }, (_, shirtIndex) => (
                            <TableRow
                              key={shirtIndex}
                              className="hover:bg-muted/30 transition-colors"
                            >
                              {/* Index */}
                              <TableCell className="align-top py-3 text-center">
                                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                                  {shirtIndex + 1}
                                </span>
                              </TableCell>

                              {/* Shirt Number */}
                              <TableCell className="align-top py-3">
                                <group.Field
                                  name={`shirt_numbers[${shirtIndex}].shirt_number`}
                                >
                                  {(shirtNumberField) => (
                                    <NumberField
                                      field={shirtNumberField}
                                      label={tLabels("shirtNumber")}
                                      placeholder={
                                        tPlaceholders("shirtNumber") || ""
                                      }
                                      required
                                      hideLabel
                                    />
                                  )}
                                </group.Field>
                              </TableCell>

                              {/* Start Date */}
                              <TableCell className="align-top py-3">
                                <group.Field
                                  name={`shirt_numbers[${shirtIndex}].start_date`}
                                >
                                  {(startDateField) => (
                                    <group.Subscribe
                                      selector={(state) => state.values}
                                    >
                                      {() => {
                                        const joinedAt =
                                          group.getFieldValue(
                                            "career.joined_at",
                                          );
                                        const leftAt =
                                          group.getFieldValue("career.left_at");

                                        const previousEndDate =
                                          shirtIndex > 0
                                            ? group.getFieldValue(
                                                `shirt_numbers[${shirtIndex - 1}].end_date`,
                                              )
                                            : undefined;

                                        const endDate =
                                          group.getFieldValue(
                                            `shirt_numbers[${shirtIndex}].end_date`,
                                          ) ?? undefined;

                                        const nextStartDate =
                                          group.getFieldValue(
                                            `shirt_numbers[${shirtIndex + 1}].start_date`,
                                          ) ?? undefined;

                                        const previousEndDateParsed =
                                          parseDateString(previousEndDate);
                                        const joinedAtParsed =
                                          parseDateString(joinedAt);
                                        const nextStartDateParsed =
                                          parseDateString(nextStartDate);
                                        const endDateParsed =
                                          parseDateString(endDate);
                                        const leftAtParsed =
                                          parseDateString(leftAt) ?? undefined;

                                        const minStartDate =
                                          previousEndDateParsed
                                            ? addDays(previousEndDateParsed, 1)
                                            : joinedAtParsed;

                                        const maxStartDate =
                                          endDateParsed ??
                                          (nextStartDateParsed
                                            ? subDays(nextStartDateParsed, 1)
                                            : (leftAtParsed ??
                                              new Date(2100, 11, 31)));

                                        return (
                                          <DateField
                                            field={startDateField}
                                            label={tLabels("startDate")}
                                            placeholder={
                                              tPlaceholders("startDate") || ""
                                            }
                                            startMonth={minStartDate}
                                            endMonth={maxStartDate}
                                            minDate={minStartDate}
                                            maxDate={maxStartDate}
                                            required
                                            hideLabel
                                          />
                                        );
                                      }}
                                    </group.Subscribe>
                                  )}
                                </group.Field>
                              </TableCell>

                              {/* End Date */}
                              <TableCell className="align-top py-3">
                                <group.Field
                                  name={`shirt_numbers[${shirtIndex}].end_date`}
                                >
                                  {(endDateField) => (
                                    <group.Subscribe
                                      selector={(state) => state.values}
                                    >
                                      {() => {
                                        const joinedAt =
                                          group.getFieldValue(
                                            "career.joined_at",
                                          );
                                        const leftAt =
                                          group.getFieldValue("career.left_at");

                                        const previousEndDate =
                                          shirtIndex > 0
                                            ? group.getFieldValue(
                                                `shirt_numbers[${shirtIndex - 1}].end_date`,
                                              )
                                            : undefined;

                                        const startDate = group.getFieldValue(
                                          `shirt_numbers[${shirtIndex}].start_date`,
                                        );

                                        const nextStartDate =
                                          group.getFieldValue(
                                            `shirt_numbers[${shirtIndex + 1}].start_date`,
                                          );

                                        const startDateParsed =
                                          parseDateString(startDate);
                                        const previousEndDateParsed =
                                          parseDateString(previousEndDate);
                                        const joinedAtParsed =
                                          parseDateString(joinedAt);
                                        const nextStartDateParsed =
                                          parseDateString(nextStartDate);
                                        const leftAtParsed =
                                          parseDateString(leftAt) ?? undefined;

                                        const minEndDate = startDateParsed
                                          ? startDateParsed
                                          : previousEndDateParsed
                                            ? addDays(previousEndDateParsed, 1)
                                            : joinedAtParsed;

                                        const maxEndDate = nextStartDateParsed
                                          ? subDays(nextStartDateParsed, 1)
                                          : (leftAtParsed ??
                                            new Date(2100, 11, 31));

                                        return (
                                          <DateField
                                            field={endDateField}
                                            label={tLabels("endDate")}
                                            placeholder={
                                              tPlaceholders("endDate") || ""
                                            }
                                            startMonth={minEndDate}
                                            endMonth={maxEndDate}
                                            minDate={minEndDate}
                                            maxDate={maxEndDate}
                                            required
                                            hideLabel
                                          />
                                        );
                                      }}
                                    </group.Subscribe>
                                  )}
                                </group.Field>
                              </TableCell>

                              {/* Actions */}
                              <TableCell className="align-top py-3 text-center">
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="icon"
                                  disabled={!canRemove}
                                  onClick={() => field.removeValue(shirtIndex)}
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
          </group.Subscribe>
        )}
      </group.Field>
    );
  },
});

export default PlayerShirtNumberSection;
