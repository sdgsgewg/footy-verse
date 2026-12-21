"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import {
  usePlayerMarketValueEdit,
  usePlayerMarketValues,
  usePlayerMarketValueSubmit,
} from "@/hooks/dashboard/player-market-values";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerMarketValueHistoryTable } from "@/components/players/table";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import { useTranslations } from "next-intl";
import PlayerMarketValueForm from "@/components/forms/player-market-values/PlayerMarketValueForm";

interface Props {
  playerLookup: PlayerLookupResponse;
}

export default function UpsertPlayerMarketValuePage({ playerLookup }: Props) {
  const router = useRouter();

  const tTable = useTranslations("dashboard.playerMarketValues.table");

  const { getTitle } = useCrudPageTitle();

  const { player, isLoading, error, refetch } = usePlayerDetail(
    playerLookup.id,
  );

  const { playerMarketValues } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

  const { editPlayerMarketValues } = usePlayerMarketValueEdit(playerLookup.id);

  const { submit, isSubmitting } = usePlayerMarketValueSubmit(playerLookup);

  // Initial request is still loading and no cached player data is available yet.
  if (!player && isLoading) {
    return <EntityLoading entity="player" />;
  }

  // Initial request failed before any player data could be loaded.
  if (!player && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  // Fallback: no player data is available even though loading has finished.
  if (!player) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <TableFormLayout
      title={getTitle("upsert", "playerMarketValue", `${player.shortName}`)}
      columns={1}
      tableTitle={tTable("title")}
      table={
        <PlayerMarketValueHistoryTable
          playerMarketValues={playerMarketValues}
        />
      }
      form={
        <PlayerMarketValueForm
          playerMarketValues={editPlayerMarketValues}
          loading={isSubmitting}
          onSubmit={(payload) =>
            submit({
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
