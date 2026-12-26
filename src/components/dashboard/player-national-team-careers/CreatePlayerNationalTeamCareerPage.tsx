"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import {
  usePlayerNationalTeamCareers,
  usePlayerNationalTeamCareerSubmit,
} from "@/hooks/dashboard/player-national-teams";
import CreatePlayerNationalTeamCareerForm from "@/components/forms/player-national-team-careers/CreatePlayerNationalTeamCareerForm";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerNationalTeamCareerHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";

interface Props {
  playerLookup: PlayerLookupResponse;
}

export default function CreatePlayerNationalTeamCareerPage({
  playerLookup,
}: Props) {
  const { getTitle } = useCrudPageTitle();

  const { player, isLoading, error, refetch } = usePlayerDetail(
    playerLookup.id,
  );

  const { playerNationalTeamCareers } = usePlayerNationalTeamCareers({
    playerId: player?.id,
  });

  const { submit, isSubmitting } =
    usePlayerNationalTeamCareerSubmit(playerLookup);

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
            "playerNationalTeamCareer",
            `${readyPlayer.shortName}`,
          )}
          columns={1}
          tableTitle="National Team History"
          table={
            <PlayerNationalTeamCareerHistoryTable
              playerLookup={playerLookup}
              playerNationalTeamCareers={playerNationalTeamCareers}
            />
          }
          form={
            <CreatePlayerNationalTeamCareerForm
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
