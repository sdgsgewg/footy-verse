"use client";

import { useNationalityDetail } from "@/hooks/dashboard/nationalities";
import { NationalityLookupResponse } from "@/types/nationality";
import {
  useNationalTeamsForEdit,
  useNationalTeamSubmit,
} from "@/hooks/dashboard/national-teams";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import NationalTeamForm from "@/components/forms/national-teams/NationalTeamForm";
import { NationalTeamTable } from "../nationalities/table";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

export default function UpsertNationalTeamPage({ nationalityLookup }: Props) {
  const { tTable } = useDashboardTranslations("nationalTeam");

  const { getTitle } = useCrudPageTitle();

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

  const { submit, isSubmitting } = useNationalTeamSubmit(nationalityLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationalityLookup.slug}`,
  );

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
            <TableFormLayout
              title={getTitle(
                "upsert",
                "nationalTeam",
                `${readyNationality.name}`,
              )}
              columns={1}
              tableTitle={tTable("title")}
              table={
                <NationalTeamTable nationalityLookup={nationalityLookup} />
              }
              form={
                <NationalTeamForm
                  nationalTeams={readyNationalTeamsForEdit}
                  loading={isSubmitting}
                  isInitialLoading={isNationalTeamsForEditLoading}
                  disableGuard={disableGuard}
                  onSubmit={(payload) =>
                    submit({
                      payload,
                      onSuccess: navigateBack,
                    })
                  }
                />
              }
              backHref={`${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationalityLookup.slug}`}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
