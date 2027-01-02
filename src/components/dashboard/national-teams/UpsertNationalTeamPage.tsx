"use client";

import { useNationalityDetail } from "@/hooks/dashboard/nationalities";
import {
  NationalityDetailResponse,
  NationalityLookupResponse,
} from "@/types/nationality";
import {
  useNationalTeamForm,
  useNationalTeamsForEdit,
  useNationalTeamSubmit,
} from "@/hooks/dashboard/national-teams";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import NationalTeamForm from "@/components/forms/national-teams/NationalTeamForm";
import { NationalTeamTable } from "../nationalities/table";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { NationalTeamEditResponse } from "@/types/national-team";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

interface ContentProps {
  nationalityLookup: NationalityLookupResponse;
  readyNationality: NationalityDetailResponse;
  readyNationalTeamsForEdit: NationalTeamEditResponse[];
  isInitialLoading?: boolean;
}

function UpsertNationalTeamContent({
  nationalityLookup,
  readyNationality,
  readyNationalTeamsForEdit,
  isInitialLoading,
}: ContentProps) {
  const { tTable } = useDashboardTranslations("nationalTeam");

  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useNationalTeamSubmit(nationalityLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["nationality"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["nationalTeam"]["formId"];

  const form = useNationalTeamForm({
    nationalTeams: readyNationalTeamsForEdit,
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("upsert", "nationalTeam", `${readyNationality.name}`)}
      columns={1}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      tableTitle={tTable("title")}
      table={<NationalTeamTable nationalityLookup={nationalityLookup} />}
      form={
        <NationalTeamForm
          form={form}
          formId={formId}
          isInitialLoading={isInitialLoading}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
      backHref={`${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationalityLookup.slug}`}
    />
  );
}

export default function UpsertNationalTeamPage({ nationalityLookup }: Props) {
  const {
    nationality,
    isLoading: isNationalityLoading,
    error: isNationalityError,
    refetch: refetchNationality,
  } = useNationalityDetail(nationalityLookup.id);

  const {
    nationalTeamsForEdit,
    isLoading: isNationalTeamsForEditLoading,
    error: isNationalTeamsForEditError,
    refetch: refetchNationalTeamsForEdit,
  } = useNationalTeamsForEdit(nationalityLookup.id);

  return (
    <PageStateWrapper
      entityKey="nationality"
      data={nationality}
      isLoading={isNationalityLoading}
      error={isNationalityError}
      onRetry={refetchNationality}
    >
      {(readyNationality) => (
        <PageStateWrapper
          entityKey="nationalTeam"
          data={nationalTeamsForEdit}
          isLoading={isNationalTeamsForEditLoading}
          error={isNationalTeamsForEditError}
          onRetry={refetchNationalTeamsForEdit}
        >
          {(readyNationalTeamsForEdit) => (
            <UpsertNationalTeamContent
              nationalityLookup={nationalityLookup}
              readyNationality={readyNationality}
              readyNationalTeamsForEdit={readyNationalTeamsForEdit}
              isInitialLoading={isNationalTeamsForEditLoading}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
