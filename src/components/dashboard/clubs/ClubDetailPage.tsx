"use client";

import ClubDetailPageLayout from "@/components/layout/detail-page/ClubDetailPageLayout";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import { useClubTeams } from "@/hooks/club-teams";
import { ClubTeamTable } from "@/components/dashboard/clubs/table";
import SectionHeader from "@/components/players/sections/SectionHeader";
import { useTranslations } from "next-intl";
import ClubSummary from "@/components/dashboard/clubs/summary/ClubSummary";
import { useClubTeamActions } from "@/hooks/dashboard/club-teams";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  clubLookup: ClubLookupResponse;
  returnTo?: string;
}

const ClubDetailPage = ({ clubLookup, returnTo }: Props) => {
  const tClubTeamTable = useTranslations("dashboard.clubTeams.table");

  const { club, isLoading, error, refetch } = useClubDetail(clubLookup.id);

  const { clubTeams } = useClubTeams({
    clubId: clubLookup.id,
  });

  const { handleUpsert: handleUpsertClubTeam } = useClubTeamActions(clubLookup);

  const content = (
    <>
      <section>
        <SectionHeader
          title={tClubTeamTable("title")}
          onUpsert={handleUpsertClubTeam}
        />

        <ClubTeamTable
          clubLookup={clubLookup}
          clubTeams={clubTeams}
          showActions
        />
      </section>
    </>
  );

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyClub) => (
        <ClubDetailPageLayout
          title={readyClub.shortName}
          summary={<ClubSummary summary={readyClub} />}
          content={content}
          returnTo={returnTo}
        />
      )}
    </PageStateWrapper>
  );
};

export default ClubDetailPage;
