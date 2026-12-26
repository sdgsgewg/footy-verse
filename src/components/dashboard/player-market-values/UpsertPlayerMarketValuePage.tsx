"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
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
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  playerLookup: PlayerLookupResponse;
}

export default function UpsertPlayerMarketValuePage({ playerLookup }: Props) {
  const router = useRouter();

  const tTable = useTranslations("dashboard.playerMarketValues.table");

  const { getTitle } = useCrudPageTitle();

  const {
    player,
    isLoading: isPlayerLoading,
    error: isPlayerError,
    refetch: refetchPlayer,
  } = usePlayerDetail(playerLookup.id);

  const {
    playerMarketValues,
    isLoading: isPlayerMarketValuesLoading,
    error: isPlayerMarketValuesError,
    refetch: refetchPlayerMarketValues,
  } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

  const {
    editPlayerMarketValues,
    isLoading: isEditPlayerMarketValuesLoading,
    error: isEditPlayerMarketValuesError,
    refetch: refetchEditPlayerMarketValues,
  } = usePlayerMarketValueEdit(playerLookup.id);

  const { submit, isSubmitting } = usePlayerMarketValueSubmit(playerLookup);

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
          entityKey="playerMarketValue"
          data={playerMarketValues}
          isLoading={isPlayerMarketValuesLoading}
          error={isPlayerMarketValuesError}
          onRetry={refetchPlayerMarketValues}
        >
          {(readyPlayerMarketValues) => (
            <PageStateWrapper
              entityKey="playerMarketValue"
              data={editPlayerMarketValues}
              isLoading={isEditPlayerMarketValuesLoading}
              error={isEditPlayerMarketValuesError}
              onRetry={refetchEditPlayerMarketValues}
            >
              {(readyEditPlayerMarketValues) => (
                <TableFormLayout
                  title={getTitle(
                    "upsert",
                    "playerMarketValue",
                    `${readyPlayer.shortName}`,
                  )}
                  columns={1}
                  tableTitle={tTable("title")}
                  table={
                    <PlayerMarketValueHistoryTable
                      playerMarketValues={readyPlayerMarketValues}
                    />
                  }
                  form={
                    <PlayerMarketValueForm
                      playerMarketValues={readyEditPlayerMarketValues}
                      loading={isSubmitting}
                      onSubmit={(payload) =>
                        submit({
                          payload,
                          onSuccess: () => {
                            router.push(
                              `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
                            );
                          },
                        })
                      }
                    />
                  }
                  backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`}
                />
              )}
            </PageStateWrapper>
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
