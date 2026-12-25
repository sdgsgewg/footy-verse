"use client";

import { useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";

import { SelectField } from "../fields";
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
import { getAgeGroupOptions, getGenderOptions } from "@/lib/constants/options";
import { getSquadTypeOptions } from "@/lib/clubs/options";
import { SquadType } from "@/enums/SquadType";
import { cn } from "@/lib/utils";
import EmptyFormState from "../shared/EmptyFormState";

export interface clubTeamSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  namePrefix?: string;
  minItems?: number;
  maxItems?: number;
}

/**
 * Mengambil nilai dari nested object berdasarkan dot-separated path.
 *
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

export default function ClubTeamSection({
  form,
  namePrefix,
  minItems = 0,
  maxItems,
}: clubTeamSectionProps) {
  const t = useTranslations();

  const namespace = "dashboard.clubTeams.form";

  const tForm = useTranslations(namespace);
  const tLabels = useTranslations(`${namespace}.labels`);
  const tPlaceholders = useTranslations(`${namespace}.placeholders`);
  const tCommonActions = useTranslations("common.actions");

  const arrayFieldName = namePrefix ? `${namePrefix}.clubTeams` : "clubTeams";

  const genderOptions = getGenderOptions(t);
  const squadTypeOptions = getSquadTypeOptions(t);
  const ageGroupOptions = getAgeGroupOptions(t);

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
          {(clubTeams: any[] | undefined) => {
            const items = clubTeams ?? [];
            const itemCount = items.length;

            const canAdd = maxItems === undefined || itemCount < maxItems;

            const canRemove = itemCount > minItems;

            const isAllFieldsFilled = items.every(
              (item) =>
                item.gender != null &&
                item.gender !== "" &&
                item.squad_type != null &&
                item.squad_type !== "",
            );

            const handleAdd = () => {
              if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                return;
              }

              field.pushValue({
                gender: null,
                squad_type: null,
                age_group: null,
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
                    namespace={namespace}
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

                          <TableHead className="min-w-50 font-semibold">
                            {tLabels("gender")}{" "}
                            <span className="text-destructive">*</span>
                          </TableHead>

                          <TableHead className="min-w-50 font-semibold">
                            {tLabels("squadType")}{" "}
                            <span className="text-destructive">*</span>
                          </TableHead>

                          <TableHead className="min-w-48 font-semibold">
                            {tLabels("ageGroup")}
                          </TableHead>

                          <TableHead className="w-16 text-center font-semibold" />
                        </TableRow>
                      </TableHeader>

                      <form.Subscribe
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        selector={(state: any) => state.fieldMeta}
                      >
                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                        {(fieldMeta: any) => (
                          <TableBody>
                            {Array.from(
                              { length: itemCount },
                              (_, rowIndex) => {
                                const ageGroupFieldName = `${arrayFieldName}[${rowIndex}].age_group`;

                                const hasError =
                                  fieldMeta[ageGroupFieldName]?.errors.length >
                                  0;

                                return (
                                  <TableRow
                                    key={rowIndex}
                                    className={cn(
                                      "transition-colors",
                                      hasError
                                        ? "bg-destructive/5 hover:bg-destructive/10"
                                        : "hover:bg-muted/30",
                                    )}
                                  >
                                    {/* Index */}
                                    <TableCell className="align-top py-3 text-center">
                                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                                        {rowIndex + 1}
                                      </span>
                                    </TableCell>

                                    {/* Gender */}
                                    <TableCell className="align-top py-3">
                                      <form.Field
                                        name={`${arrayFieldName}[${rowIndex}].gender`}
                                      >
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(genderField: any) => (
                                          <SelectField
                                            field={genderField}
                                            placeholder={
                                              tPlaceholders("gender") || ""
                                            }
                                            options={genderOptions}
                                            disabled={rowIndex === 0}
                                          />
                                        )}
                                      </form.Field>
                                    </TableCell>

                                    {/* Squad Type */}
                                    <TableCell className="align-top py-3">
                                      <form.Field
                                        name={`${arrayFieldName}[${rowIndex}].squad_type`}
                                      >
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(squadTypeField: any) => (
                                          <SelectField
                                            field={squadTypeField}
                                            placeholder={
                                              tPlaceholders("squadType") || ""
                                            }
                                            options={squadTypeOptions}
                                            disabled={rowIndex === 0}
                                          />
                                        )}
                                      </form.Field>
                                    </TableCell>

                                    {/* Age Group */}
                                    <TableCell className="align-top py-3">
                                      <form.Field
                                        name={`${arrayFieldName}[${rowIndex}].age_group`}
                                      >
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        {(ageGroupField: any) => (
                                          <SelectField
                                            field={ageGroupField}
                                            placeholder={
                                              tPlaceholders("ageGroup") || ""
                                            }
                                            options={ageGroupOptions}
                                            disabled={
                                              rowIndex === 0 ||
                                              items[rowIndex]?.squad_type !==
                                                SquadType.ACADEMY
                                            }
                                          />
                                        )}
                                      </form.Field>
                                    </TableCell>

                                    {/* Actions */}
                                    <TableCell className="align-top py-3 text-center">
                                      {(() => {
                                        const item = items[rowIndex];

                                        const isRequiredClubTeam =
                                          item?.squad_type ===
                                          SquadType.FIRST_TEAM;

                                        const showRemoveButton =
                                          canRemove && !isRequiredClubTeam;

                                        return showRemoveButton ? (
                                          <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() =>
                                              field.removeValue(rowIndex)
                                            }
                                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                                            title={tCommonActions("remove")}
                                          >
                                            <Trash2 className="h-4 w-4" />

                                            <span className="sr-only">
                                              {tCommonActions("remove")}
                                            </span>
                                          </Button>
                                        ) : null;
                                      })()}
                                    </TableCell>
                                  </TableRow>
                                );
                              },
                            )}
                          </TableBody>
                        )}
                      </form.Subscribe>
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
