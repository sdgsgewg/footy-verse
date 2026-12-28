"use client";

import {
  NationalTeamEditResponse,
  UpsertNationalTeamsInput,
} from "@/types/national-team";

import FormHeader from "../base/FormHeader";
import FormWrapper from "../base/FormWrapper";
import FormContentWrapper from "../base/FormContentWrapper";

import { useNationalTeamForm } from "@/hooks/dashboard/national-teams";
import { useCrudFormState } from "@/hooks/crud";

import { DynamicTableSection, FormTableHead } from "../shared";
import { getAgeGroupOptions, getGenderOptions } from "@/lib/constants/options";
import { getNationalTeamTypeOptions } from "@/lib/national-teams/options";
import { Gender } from "@/enums/Gender";
import { AgeGroup } from "@/enums/AgeGroup";
import { NationalTeamType } from "@/enums/NationalTeamType";
import { TableCell } from "@/components/ui/table";
import { SelectField } from "../fields";
import {
  useCommonTranslations,
  useDashboardTranslations,
} from "@/hooks/translations";

interface Props {
  nationalTeams?: NationalTeamEditResponse[];
  loading?: boolean;
  isInitialLoading?: boolean;
  disableGuard?: boolean;
  onSubmit: (payload: UpsertNationalTeamsInput) => void;
}

const NationalTeamForm = ({
  nationalTeams,
  loading = false,
  isInitialLoading = false,
  disableGuard = false,
  onSubmit,
}: Props) => {
  const { t } = useCommonTranslations();
  const { tForm, tLabels, tPlaceholders } =
    useDashboardTranslations("nationalTeam");

  const arrayFieldName = "nationalTeams";

  const form = useNationalTeamForm({ nationalTeams, onSubmit });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  const genderOptions = getGenderOptions(t);
  const ageGroupOptions = getAgeGroupOptions(t);
  const teamTypeOptions = getNationalTeamTypeOptions(t);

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
              <form.Subscribe
                selector={(state) => ({
                  nationalTeams: state.values.nationalTeams,
                  fieldMeta: state.fieldMeta,
                })}
              >
                {({ nationalTeams, fieldMeta }) => {
                  const items = nationalTeams ?? [];
                  const itemCount = items.length;

                  const minItems = undefined;
                  const maxItems = undefined;

                  const canAdd = maxItems === undefined || itemCount < maxItems;

                  const isAllFieldsFilled = items.every(
                    (item) =>
                      item.gender != null &&
                      item.gender !== "" &&
                      item.age_group != null &&
                      item.age_group !== "" &&
                      item.team_type != null &&
                      item.team_type !== "",
                  );

                  const handleAdd = () => {
                    if (!canAdd || (itemCount > 0 && !isAllFieldsFilled)) {
                      return;
                    }

                    field.pushValue({
                      id: null,
                      gender: null,
                      age_group: null,
                      team_type: null,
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
                        items[index]?.gender !== Gender.MEN &&
                        items[index]?.age_group !== AgeGroup.SENIOR &&
                        items[index]?.team_type !== NationalTeamType.STANDARD
                      }
                      getRowClassName={(index) => {
                        const genderMeta =
                          fieldMeta[`${arrayFieldName}[${index}].gender`];
                        const ageGroupMeta =
                          fieldMeta[`${arrayFieldName}[${index}].age_group`];
                        const teamTypeMeta =
                          fieldMeta[`${arrayFieldName}[${index}].team_type`];

                        const hasError = [
                          genderMeta,
                          ageGroupMeta,
                          teamTypeMeta,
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
                            label={tLabels("ageGroup")}
                            required
                            className="min-w-48"
                          />

                          <FormTableHead
                            label={tLabels("teamType")}
                            required
                            className="min-w-50"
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

                            {/* Age Group */}
                            <TableCell className="align-top py-3">
                              <form.Field
                                name={`${arrayFieldName}[${rowIndex}].age_group`}
                              >
                                {(ageGroupField) => (
                                  <SelectField
                                    field={ageGroupField}
                                    placeholder={
                                      tPlaceholders("ageGroup") || ""
                                    }
                                    options={ageGroupOptions}
                                    disabled={rowIndex === 0}
                                  />
                                )}
                              </form.Field>
                            </TableCell>

                            {/* Team Type */}
                            <TableCell className="align-top py-3">
                              <form.Field
                                name={`${arrayFieldName}[${rowIndex}].team_type`}
                              >
                                {(teamTypeField) => (
                                  <SelectField
                                    field={teamTypeField}
                                    placeholder={
                                      tPlaceholders("teamType") || ""
                                    }
                                    options={teamTypeOptions}
                                    disabled={rowIndex === 0}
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

export default NationalTeamForm;
