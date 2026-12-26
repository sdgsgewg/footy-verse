"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerClubTeamCareerSubmit } from "@/hooks/dashboard/player-club-team-careers";
import PlayerClubTeamCareerForm from "@/components/forms/player-club-team-careers/PlayerClubTeamCareerForm";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { usePlayerClubTeamCareers } from "@/hooks/dashboard/player-club-team-careers";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerClubTeamCareerHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";

interface Props {
  playerLookup: PlayerLookupResponse;
}

export default function CreatePlayerClubTeamCareerPage({
  playerLookup,
}: Props) {
  const { getTitle } = useCrudPageTitle();

  const { player, isLoading, error, refetch } = usePlayerDetail(
    playerLookup.id,
  );

  const { playerClubTeamCareers } = usePlayerClubTeamCareers({
    playerId: playerLookup.id,
  });

  const { submit, isSubmitting } = usePlayerClubTeamCareerSubmit(playerLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  return (
    <PageStateWrapper
      entityKey="player"
      data={player}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyPlayer) => (
        <TableFormLayout
          title={getTitle(
            "create",
            "playerClubTeamCareer",
            `${readyPlayer.shortName}`,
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
              mode="create"
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
                submit({
                  payload,
                  onSuccess: navigateBack,
                })
              }
            />
          }
          backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`}
        />
      )}
    </PageStateWrapper>
  );
}
