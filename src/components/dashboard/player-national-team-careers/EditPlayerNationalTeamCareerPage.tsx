"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerDetailResponse, PlayerLookupResponse } from "@/types/player";
import {
  useEditPlayerNationalTeamCareerForm,
  usePlayerNationalTeamCareerEdit,
  usePlayerNationalTeamCareerSubmit,
} from "@/hooks/dashboard/player-national-team-careers";
import EditPlayerNationalTeamCareerForm from "@/components/forms/player-national-team-careers/edit/EditPlayerNationalTeamCareerForm";
import {
  PlayerNationalTeamCareerEditResponse,
  PlayerNationalTeamCareerLookupResponse,
} from "@/types/player-national-team-career";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerNationalTeamCareerHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

interface Props {
  playerLookup: PlayerLookupResponse;
  playerNationalTeamCareerLookup: PlayerNationalTeamCareerLookupResponse;
}

interface ContentProps {
  playerLookup: PlayerLookupResponse;
  playerNationalTeamCareerLookup: PlayerNationalTeamCareerLookupResponse;
  readyPlayer: PlayerDetailResponse;
  readyCareer: PlayerNationalTeamCareerEditResponse;
}

function EditPlayerNationalTeamCareerContent({
  playerLookup,
  playerNationalTeamCareerLookup,
  readyPlayer,
  readyCareer,
}: ContentProps) {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = usePlayerNationalTeamCareerSubmit(
    playerLookup,
    playerNationalTeamCareerLookup,
  );

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["playerNationalTeamCareer"]["formId"];

  const form = useEditPlayerNationalTeamCareerForm({
    playerNationalTeamCareer: readyCareer,
    onSubmit: (payload) =>
      submit({
        playerNationalTeamCareerId: readyCareer.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle(
        "edit",
        "playerNationalTeamCareer",
        readyPlayer.shortName,
      )}
      columns={1}
      tableTitle="Career History"
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      table={
        <PlayerNationalTeamCareerHistoryTable playerLookup={playerLookup} />
      }
      form={
        <EditPlayerNationalTeamCareerForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
      backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${readyPlayer.slug}`}
    />
  );
}

export default function EditPlayerNationalTeamCareerPage({
  playerLookup,
  playerNationalTeamCareerLookup,
}: Props) {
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
            <EditPlayerNationalTeamCareerContent
              playerLookup={playerLookup}
              playerNationalTeamCareerLookup={playerNationalTeamCareerLookup}
              readyPlayer={readyPlayer}
              readyCareer={readyCareer}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
