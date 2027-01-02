"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerDetailResponse, PlayerLookupResponse } from "@/types/player";
import {
  usePlayerMarketValueForm,
  usePlayerMarketValuesForEdit,
  usePlayerMarketValueSubmit,
} from "@/hooks/dashboard/player-market-values";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerMarketValueHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PlayerMarketValueForm from "@/components/forms/player-market-values/PlayerMarketValueForm";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useDashboardTranslations } from "@/hooks/translations";
import { PlayerMarketValueEditResponse } from "@/types/player-market-value";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

interface Props {
  playerLookup: PlayerLookupResponse;
}

interface ContentProps {
  playerLookup: PlayerLookupResponse;
  readyPlayer: PlayerDetailResponse;
  readyPlayerMarketValuesForEdit: PlayerMarketValueEditResponse[];
  isInitialLoading?: boolean;
}

function UpsertPlayerMarketValueContent({
  playerLookup,
  readyPlayer,
  readyPlayerMarketValuesForEdit,
  isInitialLoading,
}: ContentProps) {
  const { tTable } = useDashboardTranslations("playerMarketValue");

  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = usePlayerMarketValueSubmit(playerLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["player"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["playerMarketValue"]["formId"];

  const form = usePlayerMarketValueForm({
    playerMarketValues: readyPlayerMarketValuesForEdit,
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle(
        "upsert",
        "playerMarketValue",
        `${readyPlayer.shortName}`,
      )}
      columns={1}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      tableTitle={tTable("title")}
      table={<PlayerMarketValueHistoryTable playerLookup={playerLookup} />}
      form={
        <PlayerMarketValueForm
          form={form}
          formId={formId}
          isInitialLoading={isInitialLoading}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
      backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`}
    />
  );
}

export default function UpsertPlayerMarketValuePage({ playerLookup }: Props) {
  const {
    player,
    isLoading: isPlayerLoading,
    error: isPlayerError,
    refetch: refetchPlayer,
  } = usePlayerDetail(playerLookup.id);

  const {
    playerMarketValuesForEdit,
    isLoading: isPlayerMarketValuesForEditLoading,
    error: isPlayerMarketValuesForEditError,
    refetch: refetchPlayerMarketValuesForEdit,
  } = usePlayerMarketValuesForEdit(playerLookup.id);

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
          data={playerMarketValuesForEdit}
          isLoading={isPlayerMarketValuesForEditLoading}
          error={isPlayerMarketValuesForEditError}
          onRetry={refetchPlayerMarketValuesForEdit}
        >
          {(readyPlayerMarketValuesForEdit) => (
            <UpsertPlayerMarketValueContent
              playerLookup={playerLookup}
              readyPlayer={readyPlayer}
              readyPlayerMarketValuesForEdit={readyPlayerMarketValuesForEdit}
              isInitialLoading={isPlayerMarketValuesForEditLoading}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
