"use client";

import { useTranslations } from "next-intl";

import { DateField, NumberField } from "../fields";
import { TableCell } from "@/components/ui/table";
import { parseDateString } from "@/lib/utils/date";
import { addDays, subDays } from "date-fns";
import { DynamicTableSection, FormTableHead } from "../shared";
import { withFieldGroup } from "@/lib/forms/form-hook";

type ContractGroupItem = {
  contract_start: string;
  contract_end: string;
  gross_salary?: number | null;
  net_salary?: number | null;
};

type PlayerContractGroupValues = {
  career: {
    joined_at?: string | null;
    left_at?: string | null;
  };
  contracts?: ContractGroupItem[];
};

const defaultValues: PlayerContractGroupValues = {
  career: {
    joined_at: null,
    left_at: null,
  },
  contracts: [],
};

export interface PlayerContractSectionProps {
  minItems?: number;
  maxItems?: number;
}

const PlayerContractSection = withFieldGroup({
  defaultValues,
  props: {} as PlayerContractSectionProps,
  render: function Render({ group, minItems = 0, maxItems }) {
    const namespace = "dashboard.playerClubTeamCareers.form";

    const tForm = useTranslations(`${namespace}.contracts`);
    const tLabels = useTranslations(`${namespace}.labels.contracts`);
    const tPlaceholders = useTranslations(`${namespace}.placeholders.contracts`);

    return (
      <group.Field name="contracts" mode="array">
        {(field) => (
          <group.Subscribe selector={(state) => state.values.contracts}>
            {(contracts) => {
              const items = contracts ?? [];
              const itemCount = items.length;

              const canAdd = maxItems === undefined || itemCount < maxItems;

              const isAllFieldsFilled = items.every((item) => {
                return (
                  item.contract_start != null &&
                  item.contract_start !== "" &&
                  item.contract_end != null &&
                  item.contract_end !== ""
                );
              });

              const handleAdd = () => {
                if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                  return;
                }

                const joinedAt = group.getFieldValue("career.joined_at");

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
                          <group.Field
                            name={`contracts[${rowIndex}].contract_start`}
                          >
                            {(contractStartField) => (
                              <group.Subscribe
                                selector={(state) => state.values}
                              >
                                {() => {
                                  const leftAt =
                                    group.getFieldValue("career.left_at");

                                  const previousContractStart =
                                    rowIndex > 0
                                      ? group.getFieldValue(
                                          `contracts[${rowIndex - 1}].contract_start`,
                                        )
                                      : undefined;

                                  const contractEnd =
                                    group.getFieldValue(
                                      `contracts[${rowIndex}].contract_end`,
                                    ) ?? undefined;

                                  const nextContractStart =
                                    group.getFieldValue(
                                      `contracts[${rowIndex + 1}].contract_start`,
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
                                      : (leftAtParsed ??
                                        new Date(2100, 11, 31)));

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
                              </group.Subscribe>
                            )}
                          </group.Field>
                        </TableCell>

                        {/* Contract End */}
                        <TableCell className="align-top py-3">
                          <group.Field
                            name={`contracts[${rowIndex}].contract_end`}
                          >
                            {(contractEndField) => (
                              <group.Subscribe
                                selector={(state) => state.values}
                              >
                                {() => {
                                  const joinedAt =
                                    group.getFieldValue("career.joined_at");

                                  const previousContractEnd =
                                    rowIndex > 0
                                      ? group.getFieldValue(
                                          `contracts[${rowIndex - 1}].contract_end`,
                                        )
                                      : undefined;

                                  const contractStart =
                                    group.getFieldValue(
                                      `contracts[${rowIndex}].contract_start`,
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
                              </group.Subscribe>
                            )}
                          </group.Field>
                        </TableCell>

                        {/* Gross Salary */}
                        <TableCell className="align-top py-3">
                          <group.Field
                            name={`contracts[${rowIndex}].gross_salary`}
                          >
                            {(grossSalaryField) => (
                              <NumberField
                                field={grossSalaryField}
                                label={tLabels("grossSalary")}
                                placeholder={tPlaceholders("grossSalary") || ""}
                                hideLabel
                              />
                            )}
                          </group.Field>
                        </TableCell>

                        {/* Net Salary */}
                        <TableCell className="align-top py-3">
                          <group.Field
                            name={`contracts[${rowIndex}].net_salary`}
                          >
                            {(netSalaryField) => (
                              <NumberField
                                field={netSalaryField}
                                label={tLabels("netSalary")}
                                placeholder={tPlaceholders("netSalary") || ""}
                                hideLabel
                              />
                            )}
                          </group.Field>
                        </TableCell>
                      </>
                    );
                  }}
                </DynamicTableSection>
              );
            }}
          </group.Subscribe>
        )}
      </group.Field>
    );
  },
});

export default PlayerContractSection;
