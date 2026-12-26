"use client";

import PlayerClubTeamCareerForm from "@/components/forms/player-club-team-careers/PlayerClubTeamCareerForm";
import {
  usePlayerClubTeamCareerEdit,
  usePlayerClubTeamCareers,
  usePlayerClubTeamCareerSubmit,
} from "@/hooks/dashboard/player-club-team-careers";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerDetail } from "@/hooks/dashboard/players";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { PlayerClubTeamCareerLookupResponse } from "@/types/player-club-team-career";
import PlayerClubTeamCareerHistoryTable from "@/components/players/table/PlayerClubTeamCareerHistoryTable";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  playerLookup: PlayerLookupResponse;
  playerClubTeamCareerLookup: PlayerClubTeamCareerLookupResponse;
}

export default function EditPlayerClubTeamCareerPage({
  playerLookup,
  playerClubTeamCareerLookup,
}: Props) {
  const { getTitle } = useCrudPageTitle();

  const {
    player,
    isLoading: isPlayerLoading,
    error: isPlayerError,
    refetch: refetchPlayer,
  } = usePlayerDetail(playerLookup.id);

  const {
    playerClubTeamCareer,
    isLoading: isCareerLoading,
    error: isCareerError,
    refetch: refetchCareer,
  } = usePlayerClubTeamCareerEdit({
    playerId: playerLookup.id,
    playerClubTeamCareerId: playerClubTeamCareerLookup.id,
  });

  const { playerClubTeamCareers } = usePlayerClubTeamCareers({
    playerId: playerLookup.id,
  });

  const { submit, isSubmitting } = usePlayerClubTeamCareerSubmit(
    playerLookup,
    playerClubTeamCareerLookup,
  );

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  return (
    <PageStateWrapper
      entityKey="player"
      data={player}
      isLoading={isPlayerLoading}
      error={isPlayerError}
      onRetry={refetchPlayer}
    >
      {(readyPlayer) => (
        <PageStateWrapper
          entityKey="playerClubTeamCareer"
          data={playerClubTeamCareer}
          isLoading={isCareerLoading}
          error={isCareerError}
          onRetry={refetchCareer}
        >
          {(readyCareer) => (
            <TableFormLayout
              title={getTitle(
                "edit",
                "playerClubTeamCareer",
                readyPlayer.shortName,
              )}
              columns={1}
              tableTitle="Career History"
              table={
                <PlayerClubTeamCareerHistoryTable
                  playerLookup={playerLookup}
                  playerClubTeamCareers={playerClubTeamCareers}
                />
              }
              form={
                <PlayerClubTeamCareerForm
                  mode="edit"
                  playerClubTeamCareer={readyCareer}
                  loading={isSubmitting}
                  disableGuard={disableGuard}
                  onSubmit={(payload) =>
                    submit({
                      playerClubTeamCareerId: readyCareer.id,
                      payload,
                      onSuccess: navigateBack,
                    })
                  }
                />
              }
              backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${readyPlayer.slug}`}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
