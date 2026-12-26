"use client";

import ClubDetailPageLayout from "@/components/layout/detail-page/ClubDetailPageLayout";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubLookupResponse } from "@/types/club";
import { useClubTeams } from "@/hooks/club-teams";
import { TeamType } from "@/enums/TeamType";
import { useGroupedPlayers } from "@/hooks/players";
import { useEffect } from "react";
import { SquadType } from "@/enums/SquadType";
import ClubFilterSection from "./filter/ClubFilterSection";
import { useClubTeamSummary } from "@/hooks/dashboard/club-teams";
import ClubTeamSummary from "../dashboard/club-teams/summary/ClubTeamSummary";
import useGroupedPlayerFilter from "@/hooks/players/useGroupedPlayerFilter";
import ClubTeamSummarySkeleton from "../dashboard/club-teams/summary/ClubTeamSummarySkeleton";
import PlayerListSection from "../players/PlayerListSection";
import PageStateWrapper from "../shared/PageStateWrapper";

interface Props {
  clubLookup: ClubLookupResponse;
}

const ClubDetailPage = ({ clubLookup }: Props) => {
  const {
    club,
    isLoading: isClubLoading,
    error: isClubError,
    refetch: refetchClub,
  } = useClubDetail(clubLookup.id);

  const { filters, updateFilter } = useGroupedPlayerFilter();

  const { clubTeams, isLoading: isClubTeamsLoading } = useClubTeams({
    clubId: clubLookup.id,
  });

  const seniorTeam = clubTeams.find(
    (team) => team.squadType === SquadType.FIRST_TEAM,
  );

  const selectedClubTeamId =
    filters.clubTeamId ?? seniorTeam?.id ?? clubTeams[0]?.id;

  const { clubTeamSummary, isLoading: isClubTeamSummaryLoading } =
    useClubTeamSummary({
      clubId: clubLookup.id,
      teamId: selectedClubTeamId,
    });

  const {
    groupedPlayers,
    isLoading: isPlayersLoading,
    error: isPlayersError,
    refetch: refetchPlayers,
  } = useGroupedPlayers({
    clubTeamId: selectedClubTeamId,
  });

  useEffect(() => {
    if (filters.clubTeamId) return;

    if (!seniorTeam) return;

    updateFilter("clubTeamId", seniorTeam.id);
  }, [filters.clubTeamId, seniorTeam, updateFilter]);

  const isTeamLoading = isClubTeamsLoading || isClubTeamSummaryLoading;

  const summary = isTeamLoading ? (
    <ClubTeamSummarySkeleton />
  ) : clubTeamSummary ? (
    <ClubTeamSummary summary={clubTeamSummary} />
  ) : null;

  // Player List in grid style
  const content = (
    <>
      <ClubFilterSection filters={filters} updateFilter={updateFilter} />

      <PlayerListSection
        teamType={TeamType.CLUB}
        groupedPlayers={groupedPlayers}
        isLoading={isPlayersLoading}
        error={isPlayersError}
        onRetry={() => void refetchPlayers()}
      />
    </>
  );

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isClubLoading}
      error={isClubError}
      onRetry={refetchClub}
    >
      {(readyClub) => (
        <ClubDetailPageLayout
          title={readyClub.shortName}
          summary={summary}
          content={content}
        />
      )}
    </PageStateWrapper>
  );
};

export default ClubDetailPage;
