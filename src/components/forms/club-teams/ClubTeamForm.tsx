"use client";

import { ClubTeamForm as ClubTeamFormApi } from "@/hooks/dashboard/club-teams";

import { SquadType } from "@/enums/SquadType";
import { TableCell } from "@/components/ui/table";
import { getAgeGroupOptions, getGenderOptions } from "@/lib/constants/options";
import { getSquadTypeOptions } from "@/lib/clubs/options";
import { useTranslations } from "next-intl";
import { SelectField } from "../fields";
import { DynamicTableSection, FormTableHead } from "../shared";
import { useDashboardTranslations } from "@/hooks/translations";
import { BaseForm, FormContentWrapper } from "../base";

interface Props {
  form: ClubTeamFormApi;
  formId: string;
  isInitialLoading?: boolean;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const ClubTeamForm = ({
  form,
  formId,
  isInitialLoading = false,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const t = useTranslations();
  const { tForm, tLabels, tPlaceholders } =
    useDashboardTranslations("clubTeam");

  const arrayFieldName = "clubTeams";

  const genderOptions = getGenderOptions(t);
  const squadTypeOptions = getSquadTypeOptions(t);
  const ageGroupOptions = getAgeGroupOptions(t);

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
            <form.Subscribe
              selector={(state) => ({
                clubTeams: state.values.clubTeams,
                fieldMeta: state.fieldMeta,
              })}
            >
              {({ clubTeams, fieldMeta }) => {
                const items = clubTeams ?? [];
                const itemCount = items.length;

                const minItems = undefined;
                const maxItems = undefined;

                const canAdd = maxItems === undefined || itemCount < maxItems;

                const isAllFieldsFilled = items.every((item) => {
                  const hasRequiredFields =
                    item.gender != null &&
                    item.gender !== "" &&
                    item.squad_type != null &&
                    item.squad_type !== "";

                  const isAcademy = item.squad_type === SquadType.ACADEMY;

                  const hasRequiredAgeGroup =
                    item.age_group != null && item.age_group !== "";

                  return (
                    hasRequiredFields && (!isAcademy || hasRequiredAgeGroup)
                  );
                });

                const handleAdd = () => {
                  if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                    return;
                  }

                  field.pushValue({
                    id: null,
                    gender: null,
                    squad_type: null,
                    age_group: null,
                  });
                };

                return (
                  <DynamicTableSection
                    tForm={tForm}
                    itemCount={itemCount}
                    loading={isInitialLoading}
                    columnCount={3}
                    minItems={minItems}
                    maxItems={maxItems}
                    canAdd={isAllFieldsFilled}
                    onAdd={handleAdd}
                    onRemove={(index) => field.removeValue(index)}
                    getCanRemove={(index) =>
                      items[index]?.squad_type !== SquadType.FIRST_TEAM
                    }
                    getRowClassName={(index) => {
                      const genderMeta =
                        fieldMeta[`${arrayFieldName}[${index}].gender`];
                      const squadTypeMeta =
                        fieldMeta[`${arrayFieldName}[${index}].squad_type`];
                      const ageGroupMeta =
                        fieldMeta[`${arrayFieldName}[${index}].age_group`];

                      const hasError = [
                        genderMeta,
                        squadTypeMeta,
                        ageGroupMeta,
                      ].some((meta) => (meta?.errors.length ?? 0) > 0);

                      return hasError
                        ? "bg-destructive/5 hover:bg-destructive/10"
                        : undefined;
                    }}
                    header={
                      <>
                        <FormTableHead
                          label={tLabels("gender")}
                          required
                          className="min-w-50"
                        />

                        <FormTableHead
                          label={tLabels("squadType")}
                          required
                          className="min-w-50"
                        />

                        <FormTableHead
                          label={tLabels("ageGroup")}
                          className="min-w-48"
                        />
                      </>
                    }
                  >
                    {(rowIndex) => {
                      return (
                        <>
                          {/* Gender */}
                          <TableCell className="align-top py-3">
                            <form.Field
                              name={`${arrayFieldName}[${rowIndex}].gender`}
                            >
                              {(genderField) => (
                                <SelectField
                                  field={genderField}
                                  placeholder={tPlaceholders("gender") || ""}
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
                              {(squadTypeField) => (
                                <SelectField
                                  field={squadTypeField}
                                  placeholder={tPlaceholders("squadType") || ""}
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
                              {(ageGroupField) => (
                                <SelectField
                                  field={ageGroupField}
                                  placeholder={tPlaceholders("ageGroup") || ""}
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

export default ClubTeamForm;
