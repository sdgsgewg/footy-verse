"use client";

import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import { ClubLookupResponse } from "@/types/club";
import { ClubTeamLookupResponse } from "@/types/club-team";
import { useClubTeamSummary } from "@/hooks/dashboard/club-teams";
import ClubTeamDetailPageLayout from "@/components/layout/detail-page/ClubTeamDetailPageLayout";

interface Props {
  clubLookup: ClubLookupResponse;
  clubTeamLookup: ClubTeamLookupResponse;
  returnTo: string;
}

const ClubTeamDetailPage = ({
  clubLookup,
  clubTeamLookup,
  returnTo,
}: Props) => {
  const { clubTeamSummary, isLoading, error, refetch } = useClubTeamSummary({
    clubId: clubLookup.id,
    teamId: clubTeamLookup.id,
  });

  if (!clubTeamSummary && isLoading) {
    return <EntityLoading entity="clubTeam" />;
  }

  if (!clubTeamSummary && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  if (!clubTeamSummary) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <ClubTeamDetailPageLayout
      clubTeamSummary={clubTeamSummary}
      returnTo={returnTo}
    />
  );
};

export default ClubTeamDetailPage;
