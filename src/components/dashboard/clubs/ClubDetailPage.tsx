"use client";

import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import ClubDetailPageLayout from "@/components/layout/detail-page/ClubDetailPageLayout";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import { useClubTeams } from "@/hooks/club-teams";
import { ClubTeamTable } from "@/components/dashboard/clubs/table";
import SectionHeader from "@/components/players/sections/SectionHeader";
import { useTranslations } from "next-intl";
import ClubSummary from "@/components/dashboard/clubs/summary/ClubSummary";
import { useClubTeamActions } from "@/hooks/dashboard/club-teams";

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

  // Initial request is still loading and no cached club data is available yet.
  if (!club && isLoading) {
    return <EntityLoading entity="club" />;
  }

  // Initial request failed before any club data could be loaded.
  if (!club && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  // Fallback: no club data is available even though loading has finished.
  if (!club) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  const summary = <ClubSummary summary={club} />;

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

  const { shortName } = club;

  return (
    <ClubDetailPageLayout
      title={shortName}
      summary={summary}
      content={content}
      returnTo={returnTo}
    />
  );
};

export default ClubDetailPage;
