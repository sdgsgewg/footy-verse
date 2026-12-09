"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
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

  const { player } = usePlayerDetail(playerLookup.id);

  const { playerNationalTeamCareer, isLoading, error, refetch } =
    usePlayerNationalTeamCareerEdit({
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

  if (!player && isLoading) {
    return <EntityLoading entity="playerNationalTeamCareer" />;
  }

  if (!player && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  if (!player) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  if (!playerNationalTeamCareer && isLoading) {
    return <EntityLoading entity="playerNationalTeamCareer" />;
  }

  if (!playerNationalTeamCareer && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  if (!playerNationalTeamCareer) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <TableFormLayout
      title={getTitle(
        "edit",
        "playerNationalTeamCareer",
        `${player.shortName}`,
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
          playerNationalTeamCareer={playerNationalTeamCareer}
          loading={isSubmitting}
          onSubmit={(payload) =>
            submit({
              playerNationalTeamCareerId: playerNationalTeamCareer.id,
              payload,
              onSuccess: () => {
                router.push(
                  `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${player.slug}`,
                );
              },
            })
          }
        />
      }
      backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${player.slug}`}
    />
  );
}
