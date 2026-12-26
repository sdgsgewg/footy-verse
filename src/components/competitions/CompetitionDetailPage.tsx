"use client";

import { CompetitionLookupResponse } from "@/types/competition";
import { useCompetitionDetail } from "@/hooks/dashboard/competitions";
import CompetitionDetailPageLayout from "../layout/detail-page/CompetitionDetailPageLayout";
import PageStateWrapper from "../shared/PageStateWrapper";

interface Props {
  competitionLookup: CompetitionLookupResponse;
  returnTo?: string;
}

export default function CompetitionDetailPage({
  competitionLookup,
  returnTo,
}: Props) {
  const { competition, isLoading, error, refetch } = useCompetitionDetail(
    competitionLookup.id,
  );

  return (
    <PageStateWrapper
      entityKey="competition"
      data={competition}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyCompetition) => (
        <CompetitionDetailPageLayout
          competition={readyCompetition}
          returnTo={returnTo}
        />
      )}
    </PageStateWrapper>
  );
}
