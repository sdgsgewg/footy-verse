"use client";

import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import { NationalTeamLookupResponse } from "@/types/national-team";
import { useNationalTeamSummary } from "@/hooks/dashboard/national-teams";
import { NationalityLookupResponse } from "@/types/nationality";
import NationalTeamDetailPageLayout from "@/components/layout/detail-page/NationalTeamDetailPageLayout";

interface Props {
  nationalityLookup: NationalityLookupResponse;
  nationalTeamLookup: NationalTeamLookupResponse;
  returnTo: string;
}

const NationalTeamDetailPage = ({
  nationalityLookup,
  nationalTeamLookup,
  returnTo,
}: Props) => {
  const { nationalTeamSummary, isLoading, error, refetch } =
    useNationalTeamSummary({
      nationId: nationalityLookup.id,
      teamId: nationalTeamLookup.id,
    });

  if (!nationalTeamSummary && isLoading) {
    return <EntityLoading entity="nationalTeam" />;
  }

  if (!nationalTeamSummary && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  if (!nationalTeamSummary) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <NationalTeamDetailPageLayout
      nationalTeamSummary={nationalTeamSummary}
      returnTo={returnTo}
    />
  );
};

export default NationalTeamDetailPage;
