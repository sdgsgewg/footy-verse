"use client";

import { useNationalityDetail } from "@/hooks/dashboard/nationalities";
import { NationalityLookupResponse } from "@/types/nationality";
import { useNationalTeams } from "@/hooks/national-teams";
import NationalityDetailPageLayout from "@/components/layout/detail-page/NationalityDetailPageLayout";
import SectionHeader from "@/components/players/sections/SectionHeader";
import { NationalTeamTable } from "@/components/dashboard/nationalities/table";
import NationalitySummary from "@/components/dashboard/nationalities/summary/NationalitySummary";
import { useNationalTeamActions } from "@/hooks/dashboard/national-teams";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  nationalityLookup: NationalityLookupResponse;
  returnTo?: string;
}

const NationalityDetailPage = ({ nationalityLookup, returnTo }: Props) => {
  const { tTable: tNationalTeamTable } =
    useDashboardTranslations("nationalTeam");

  const { nationality, isLoading, error, refetch } = useNationalityDetail(
    nationalityLookup.id,
  );

  const { nationalTeams } = useNationalTeams({
    nationId: nationalityLookup.id,
  });

  const { handleUpsert: handleUpsertNationalTeam } =
    useNationalTeamActions(nationalityLookup);

  const content = (
    <>
      <section>
        <SectionHeader
          title={tNationalTeamTable("title")}
          onUpsert={handleUpsertNationalTeam}
        />
        <NationalTeamTable
          nationalityLookup={nationalityLookup}
          nationalTeams={nationalTeams}
          showActions
        />
      </section>
    </>
  );

  return (
    <PageStateWrapper
      entityKey="nationality"
      data={nationality}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyNationality) => (
        <NationalityDetailPageLayout
          title={readyNationality.name}
          summary={<NationalitySummary summary={readyNationality} />}
          content={content}
          returnTo={returnTo}
        />
      )}
    </PageStateWrapper>
  );
};

export default NationalityDetailPage;
