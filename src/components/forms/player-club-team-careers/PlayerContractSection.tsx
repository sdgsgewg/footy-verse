"use client";

import { useTranslations } from "next-intl";

import { DateField, NumberField } from "../fields";
import { TableCell } from "@/components/ui/table";
import { parseDateString } from "@/lib/utils/date";
import { addDays, subDays } from "date-fns";
import { PlayerClubTeamCareerForm } from "@/hooks/dashboard/player-club-team-careers";
import { DynamicTableSection, FormTableHead } from "../shared";

export interface PlayerContractSectionProps {
  form: PlayerClubTeamCareerForm;
  minItems?: number;
  maxItems?: number;
}

export default function PlayerContractSection({
  form,
  minItems = 0,
  maxItems,
}: PlayerContractSectionProps) {
  const namespace = "dashboard.playerClubTeamCareers.form";

  const tForm = useTranslations(`${namespace}.contracts`);
  const tLabels = useTranslations(`${namespace}.labels.contracts`);
  const tPlaceholders = useTranslations(`${namespace}.placeholders.contracts`);

  const arrayFieldName = "contracts";
  const joinedAtFieldName = "career.joined_at";
  const leftAtFieldName = "career.left_at";

  return (
    <form.Field name={arrayFieldName} mode="array">
      {(field) => (
        <form.Subscribe selector={(state) => state.values.contracts}>
          {(contracts) => {
            const items = contracts ?? [];
            const itemCount = items.length;

            const canAdd = maxItems === undefined || itemCount < maxItems;

            const isAllFieldsFilled = items.every((item) => {
              return (
                item.contract_start != null &&
                item.contract_start != "" &&
                item.contract_end != null &&
                item.contract_end != ""
              );
            });

            const handleAdd = () => {
              if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                return;
              }

              const joinedAt = form.getFieldValue(joinedAtFieldName);

              field.pushValue({
                contract_start: itemCount === 0 && joinedAt ? joinedAt : "",
                contract_end: "",
                gross_salary: null,
                net_salary: null,
              });
            };

            return (
              <DynamicTableSection
                tForm={tForm}
                itemCount={itemCount}
                // loading={isInitialLoading}
                columnCount={4}
                minItems={minItems}
                maxItems={maxItems}
                canAdd={isAllFieldsFilled}
                onAdd={handleAdd}
                onRemove={(index) => field.removeValue(index)}
                header={
                  <>
                    <FormTableHead
                      label={tLabels("contractStart")}
                      required
                      className="min-w-50"
                    />

                    <FormTableHead
                      label={tLabels("contractEnd")}
                      required
                      className="min-w-50"
                    />

                    <FormTableHead
                      label={tLabels("grossSalary")}
                      className="min-w-48"
                    />

                    <FormTableHead
                      label={tLabels("netSalary")}
                      className="min-w-48"
                    />
                  </>
                }
              >
                {(rowIndex) => {
                  return (
                    <>
                      {/* Contract Start */}
                      <TableCell className="align-top py-3">
                        <form.Field
                          name={`${arrayFieldName}[${rowIndex}].contract_start`}
                        >
                          {(contractStartField) => (
                            <form.Subscribe selector={(state) => state.values}>
                              {() => {
                                const leftAt =
                                  form.getFieldValue(leftAtFieldName);

                                const previousContractStart =
                                  form.getFieldValue(
                                    `${arrayFieldName}[${rowIndex - 1}].contract_start`,
                                  ) ?? undefined;

                                const contractEnd =
                                  form.getFieldValue(
                                    `${arrayFieldName}[${rowIndex}].contract_end`,
                                  ) ?? undefined;

                                const nextContractStart =
                                  form.getFieldValue(
                                    `${arrayFieldName}[${rowIndex + 1}].contract_start`,
                                  ) ?? undefined;

                                const previousContractStartParsed =
                                  parseDateString(previousContractStart);
                                const nextContractStartParsed =
                                  parseDateString(nextContractStart);
                                const contractEndParsed =
                                  parseDateString(contractEnd);
                                const leftAtParsed =
                                  parseDateString(leftAt) ?? undefined;

                                const minContractStart =
                                  rowIndex === 0
                                    ? new Date(1, 1, 1900)
                                    : previousContractStartParsed;

                                const maxContractStart =
                                  contractEndParsed ??
                                  (nextContractStartParsed
                                    ? subDays(nextContractStartParsed, 1)
                                    : (leftAtParsed ?? new Date(2100, 11, 31)));

                                return (
                                  <DateField
                                    field={contractStartField}
                                    label={tLabels("contractStart")}
                                    placeholder={
                                      tPlaceholders("contractStart") || ""
                                    }
                                    startMonth={minContractStart}
                                    endMonth={maxContractStart}
                                    minDate={minContractStart}
                                    maxDate={maxContractStart}
                                    required
                                    hideLabel
                                  />
                                );
                              }}
                            </form.Subscribe>
                          )}
                        </form.Field>
                      </TableCell>

                      {/* Contract End */}
                      <TableCell className="align-top py-3">
                        <form.Field
                          name={`${arrayFieldName}[${rowIndex}].contract_end`}
                        >
                          {(contractEndField) => (
                            <form.Subscribe selector={(state) => state.values}>
                              {() => {
                                const joinedAt =
                                  form.getFieldValue(joinedAtFieldName);

                                const previousContractEnd =
                                  rowIndex > 0
                                    ? form.getFieldValue(
                                        `${arrayFieldName}[${rowIndex - 1}].contract_end`,
                                      )
                                    : undefined;

                                const contractStart =
                                  form.getFieldValue(
                                    `${arrayFieldName}[${rowIndex}].contract_start`,
                                  ) ?? undefined;

                                const contractStartParsed =
                                  parseDateString(contractStart);
                                const previousContractEndParsed =
                                  parseDateString(previousContractEnd);
                                const joinedAtParsed =
                                  parseDateString(joinedAt);

                                const minContractEnd = contractStartParsed
                                  ? contractStartParsed
                                  : previousContractEndParsed
                                    ? addDays(previousContractEndParsed, 1)
                                    : joinedAtParsed;

                                const maxContractEnd = new Date(2100, 11, 31);

                                return (
                                  <DateField
                                    field={contractEndField}
                                    label={tLabels("contractEnd")}
                                    placeholder={
                                      tPlaceholders("contractEnd") || ""
                                    }
                                    startMonth={minContractEnd}
                                    endMonth={maxContractEnd}
                                    minDate={minContractEnd}
                                    maxDate={maxContractEnd}
                                    required
                                    hideLabel
                                  />
                                );
                              }}
                            </form.Subscribe>
                          )}
                        </form.Field>
                      </TableCell>

                      {/* Gross Salary */}
                      <TableCell className="align-top py-3">
                        <form.Field
                          name={`${arrayFieldName}[${rowIndex}].gross_salary`}
                        >
                          {(grossSalaryField) => (
                            <NumberField
                              field={grossSalaryField}
                              label={tLabels("grossSalary")}
                              placeholder={tPlaceholders("grossSalary") || ""}
                              hideLabel
                            />
                          )}
                        </form.Field>
                      </TableCell>

                      {/* Net Salary */}
                      <TableCell className="align-top py-3">
                        <form.Field
                          name={`${arrayFieldName}[${rowIndex}].net_salary`}
                        >
                          {(netSalaryField) => (
                            <NumberField
                              field={netSalaryField}
                              label={tLabels("netSalary")}
                              placeholder={tPlaceholders("netSalary") || ""}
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
  );
}
