"use client";

import { useNationalityDetail } from "@/hooks/dashboard/nationalities";
import { NationalityLookupResponse } from "@/types/nationality";
import {
  useNationalTeamsForEdit,
  useNationalTeamSubmit,
} from "@/hooks/dashboard/national-teams";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import NationalTeamForm from "@/components/forms/national-teams/NationalTeamForm";
import { useNationalTeams } from "@/hooks/national-teams";
import { NationalTeamTable } from "../nationalities/table";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

export default function UpsertNationalTeamPage({ nationalityLookup }: Props) {
  const router = useRouter();

  const { tTable } = useDashboardTranslations("nationalTeam");

  const { getTitle } = useCrudPageTitle();

  const {
    nationality,
    isLoading: isNationalityLoading,
    error: isNationalityError,
    refetch: refetchNationality,
  } = useNationalityDetail(nationalityLookup.id);

  const {
    nationalTeams,
    isLoading: isNationalTeamsLoading,
    error: isNationalTeamsError,
    refetch: refetchNationalTeams,
  } = useNationalTeams({
    nationId: nationalityLookup.id,
  });

  const {
    nationalTeamsForEdit,
    isLoading: isNationalTeamsForEditLoading,
    error: isNationalTeamsForEditError,
    refetch: refetchNationalTeamsForEdit,
  } = useNationalTeamsForEdit(nationalityLookup.id);

  const { submit, isSubmitting } = useNationalTeamSubmit(nationalityLookup);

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
          data={nationalTeams}
          isLoading={isNationalTeamsLoading}
          error={isNationalTeamsError}
          onRetry={refetchNationalTeams}
        >
          {(readyNationalTeams) => (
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
                    <NationalTeamTable
                      nationalityLookup={nationalityLookup}
                      nationalTeams={readyNationalTeams}
                    />
                  }
                  form={
                    <NationalTeamForm
                      nationalTeams={readyNationalTeamsForEdit}
                      loading={isSubmitting}
                      onSubmit={(payload) =>
                        submit({
                          payload,
                          onSuccess: () => {
                            router.push(
                              `${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationalityLookup.slug}`,
                            );
                          },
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
      )}
    </PageStateWrapper>
  );
}
