"use client";

import { NationalTeamLookupResponse } from "@/types/national-team";
import { useNationalTeamSummary } from "@/hooks/dashboard/national-teams";
import { NationalityLookupResponse } from "@/types/nationality";
import NationalTeamDetailPageLayout from "@/components/layout/detail-page/NationalTeamDetailPageLayout";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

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

  return (
    <PageStateWrapper
      entityKey="nationalTeam"
      data={nationalTeamSummary}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyNationalTeamSummary) => (
        <NationalTeamDetailPageLayout
          nationalTeamSummary={readyNationalTeamSummary}
          returnTo={returnTo}
        />
      )}
    </PageStateWrapper>
  );
};

export default NationalTeamDetailPage;
