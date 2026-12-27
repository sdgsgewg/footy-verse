"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import {
  usePlayerMarketValues,
  usePlayerMarketValuesForEdit,
  usePlayerMarketValueSubmit,
} from "@/hooks/dashboard/player-market-values";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerMarketValueHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PlayerMarketValueForm from "@/components/forms/player-market-values/PlayerMarketValueForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerLookup: PlayerLookupResponse;
}

export default function UpsertPlayerMarketValuePage({ playerLookup }: Props) {
  const { tTable } = useDashboardTranslations("playerMarketValue");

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
    playerMarketValuesForEdit,
    isLoading: isPlayerMarketValuesForEditLoading,
    error: isPlayerMarketValuesForEditError,
    refetch: refetchPlayerMarketValuesForEdit,
  } = usePlayerMarketValuesForEdit(playerLookup.id);

  const { submit, isSubmitting } = usePlayerMarketValueSubmit(playerLookup);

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
          entityKey="playerMarketValue"
          data={playerMarketValues}
          isLoading={isPlayerMarketValuesLoading}
          error={isPlayerMarketValuesError}
          onRetry={refetchPlayerMarketValues}
        >
          {(readyPlayerMarketValues) => (
            <PageStateWrapper
              entityKey="playerMarketValue"
              data={playerMarketValuesForEdit}
              isLoading={isPlayerMarketValuesForEditLoading}
              error={isPlayerMarketValuesForEditError}
              onRetry={refetchPlayerMarketValuesForEdit}
            >
              {(readyPlayerMarketValuesForEdit) => (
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
                      playerMarketValues={readyPlayerMarketValuesForEdit}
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
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
