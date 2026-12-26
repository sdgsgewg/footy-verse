"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import {
  usePlayerNationalTeamCareerEdit,
  usePlayerNationalTeamCareers,
  usePlayerNationalTeamCareerSubmit,
} from "@/hooks/dashboard/player-national-teams";
import EditPlayerNationalTeamCareerForm from "@/components/forms/player-national-team-careers/edit/EditPlayerNationalTeamCareerForm";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { PlayerNationalTeamCareerLookupResponse } from "@/types/player-national-team-career";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerNationalTeamCareerHistoryTable } from "@/components/players/table";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  playerLookup: PlayerLookupResponse;
  playerNationalTeamCareerLookup: PlayerNationalTeamCareerLookupResponse;
}

export default function EditPlayerNationalTeamCareerPage({
  playerLookup,
  playerNationalTeamCareerLookup,
}: Props) {
  const router = useRouter();

  const { getTitle } = useCrudPageTitle();

  const {
    player,
    isLoading: isPlayerLoading,
    error: isPlayerError,
    refetch: refetchPlayer,
  } = usePlayerDetail(playerLookup.id);

  const {
    playerNationalTeamCareer,
    isLoading: isCareerLoading,
    error: isCareerError,
    refetch: refetchCareer,
  } = usePlayerNationalTeamCareerEdit({
    playerId: playerLookup.id,
    nationalTeamId: playerNationalTeamCareerLookup.id,
  });

  const { playerNationalTeamCareers: playerNationalTeams } =
    usePlayerNationalTeamCareers({
      playerId: player?.id,
    });

  const { submit, isSubmitting } = usePlayerNationalTeamCareerSubmit(
    playerLookup,
    playerNationalTeamCareerLookup,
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
          entityKey="playerNationalTeamCareer"
          data={playerNationalTeamCareer}
          isLoading={isCareerLoading}
          error={isCareerError}
          onRetry={refetchCareer}
        >
          {(readyCareer) => (
            <TableFormLayout
              title={getTitle(
                "edit",
                "playerNationalTeamCareer",
                `${readyPlayer.shortName}`,
              )}
              columns={1}
              tableTitle="National Team History"
              table={
                <PlayerNationalTeamCareerHistoryTable
                  playerLookup={playerLookup}
                  playerNationalTeamCareers={playerNationalTeams}
                />
              }
              form={
                <EditPlayerNationalTeamCareerForm
                  playerNationalTeamCareer={readyCareer}
                  loading={isSubmitting}
                  onSubmit={(payload) =>
                    submit({
                      playerNationalTeamCareerId: readyCareer.id,
                      payload,
                      onSuccess: () => {
                        router.push(
                          `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${readyPlayer.slug}`,
                        );
                      },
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
