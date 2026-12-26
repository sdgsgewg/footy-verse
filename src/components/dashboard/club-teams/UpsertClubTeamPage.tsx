"use client";

import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useClubTeams } from "@/hooks/club-teams";
import { useCrudPageTitle } from "@/hooks/crud";
import {
  useClubTeamEdit,
  useClubTeamSubmit,
} from "@/hooks/dashboard/club-teams";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { useRouter } from "@/navigation";
import { ClubLookupResponse } from "@/types/club";
import { useTranslations } from "next-intl";
import { ClubTeamTable } from "../clubs/table";
import ClubTeamForm from "@/components/forms/club-teams/ClubTeamForm";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  clubLookup: ClubLookupResponse;
}

export default function UpsertClubTeamPage({ clubLookup }: Props) {
  const router = useRouter();

  const tTable = useTranslations("dashboard.clubTeams.table");

  const { getTitle } = useCrudPageTitle();

  const {
    club,
    isLoading: isClubLoading,
    error: isClubError,
    refetch: refetchClub,
  } = useClubDetail(clubLookup.id);

  const {
    clubTeams,
    isLoading: isClubTeamsLoading,
    error: isClubTeamsError,
    refetch: refetchClubTeams,
  } = useClubTeams({
    clubId: clubLookup.id,
  });

  const {
    editClubTeams,
    isLoading: isEditClubTeamsLoading,
    error: isEditClubTeamsError,
    refetch: refetchEditClubTeams,
  } = useClubTeamEdit(clubLookup.id);

  const { submit, isSubmitting } = useClubTeamSubmit(clubLookup);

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
          data={clubTeams}
          isLoading={isClubTeamsLoading}
          error={isClubTeamsError}
          onRetry={refetchClubTeams}
        >
          {(readyClubTeams) => (
            <PageStateWrapper
              entityKey="clubTeam"
              data={editClubTeams}
              isLoading={isEditClubTeamsLoading}
              error={isEditClubTeamsError}
              onRetry={refetchEditClubTeams}
            >
              {(readyEditClubTeams) => (
                <TableFormLayout
                  title={getTitle(
                    "upsert",
                    "clubTeam",
                    `${readyClub.shortName}`,
                  )}
                  columns={1}
                  tableTitle={tTable("title")}
                  table={
                    <ClubTeamTable
                      clubLookup={clubLookup}
                      clubTeams={readyClubTeams}
                    />
                  }
                  form={
                    <ClubTeamForm
                      clubTeams={readyEditClubTeams}
                      loading={isSubmitting}
                      onSubmit={(payload) =>
                        submit({
                          payload,
                          onSuccess: () => {
                            router.push(
                              `${ENTITY_CONFIG["club"]["dashboardRoute"]}/${readyClub.slug}`,
                            );
                          },
                        })
                      }
                    />
                  }
                  backHref={`${ENTITY_CONFIG["club"]["dashboardRoute"]}/${readyClub.slug}`}
                />
              )}
            </PageStateWrapper>
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
