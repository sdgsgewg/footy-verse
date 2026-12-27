"use client";

import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle, useNavigateBackAfterSubmit } from "@/hooks/crud";
import {
  useClubTeamsForEdit,
  useClubTeamSubmit,
} from "@/hooks/dashboard/club-teams";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import { ClubTeamTable } from "../clubs/table";
import ClubTeamForm from "@/components/forms/club-teams/ClubTeamForm";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  clubLookup: ClubLookupResponse;
}

export default function UpsertClubTeamPage({ clubLookup }: Props) {
  const { tTable } = useDashboardTranslations("clubTeam");

  const { getTitle } = useCrudPageTitle();

  const {
    club,
    isLoading: isClubLoading,
    error: isClubError,
    refetch: refetchClub,
  } = useClubDetail(clubLookup.id);

  const {
    clubTeamsForEdit,
    isLoading: isClubTeamsForEditLoading,
    error: isClubTeamsForEditError,
    refetch: refetchClubTeamsForEdit,
  } = useClubTeamsForEdit(clubLookup.id);

  const { submit, isSubmitting } = useClubTeamSubmit(clubLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["club"]["dashboardRoute"]}/${clubLookup.slug}`,
  );

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isClubLoading}
      error={isClubError}
      onRetry={refetchClub}
    >
      {(readyClub) => (
        <PageStateWrapper
          entityKey="clubTeam"
          data={clubTeamsForEdit}
          isLoading={isClubTeamsForEditLoading}
          error={isClubTeamsForEditError}
          onRetry={refetchClubTeamsForEdit}
        >
          {(readyClubTeamsForEdit) => (
            <TableFormLayout
              title={getTitle("upsert", "clubTeam", `${readyClub.shortName}`)}
              columns={1}
              tableTitle={tTable("title")}
              table={<ClubTeamTable clubLookup={clubLookup} />}
              form={
                <ClubTeamForm
                  clubTeams={readyClubTeamsForEdit}
                  loading={isSubmitting}
                  isInitialLoading={isClubTeamsForEditLoading}
                  disableGuard={disableGuard}
                  onSubmit={(payload) =>
                    submit({
                      payload,
                      onSuccess: navigateBack,
                    })
                  }
                />
              }
              backHref={`${ENTITY_CONFIG["club"]["dashboardRoute"]}/${clubLookup.slug}`}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
