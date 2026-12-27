"use client";

import ClubDetailPageLayout from "@/components/layout/detail-page/ClubDetailPageLayout";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import { ClubTeamTable } from "@/components/dashboard/clubs/table";
import SectionHeader from "@/components/players/sections/SectionHeader";
import ClubSummary from "@/components/dashboard/clubs/summary/ClubSummary";
import { useClubTeamActions } from "@/hooks/dashboard/club-teams";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  clubLookup: ClubLookupResponse;
  returnTo?: string;
}

const ClubDetailPage = ({ clubLookup, returnTo }: Props) => {
  const { tTable: tClubTeamTable } = useDashboardTranslations("clubTeam");

  const { club, isLoading, error, refetch } = useClubDetail(clubLookup.id);

  const { handleUpsert: handleUpsertClubTeam } = useClubTeamActions(clubLookup);

  const content = (
    <>
      <section>
        <SectionHeader
          title={tClubTeamTable("title")}
          onUpsert={handleUpsertClubTeam}
        />

        <ClubTeamTable clubLookup={clubLookup} showActions />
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
