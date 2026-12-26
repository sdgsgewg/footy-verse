"use client";

import { ClubLookupResponse } from "@/types/club";
import { ClubTeamLookupResponse } from "@/types/club-team";
import { useClubTeamSummary } from "@/hooks/dashboard/club-teams";
import ClubTeamDetailPageLayout from "@/components/layout/detail-page/ClubTeamDetailPageLayout";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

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

  return (
    <PageStateWrapper
      entityKey="clubTeam"
      data={clubTeamSummary}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyClubTeamSummary) => (
        <ClubTeamDetailPageLayout
          clubTeamSummary={readyClubTeamSummary}
          returnTo={returnTo}
        />
      )}
    </PageStateWrapper>
  );
};

export default ClubTeamDetailPage;
