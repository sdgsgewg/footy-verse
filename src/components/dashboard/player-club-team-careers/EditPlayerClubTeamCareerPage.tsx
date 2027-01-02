"use client";

import PlayerClubTeamCareerForm from "@/components/forms/player-club-team-careers/PlayerClubTeamCareerForm";
import {
  usePlayerClubTeamCareerEdit,
  usePlayerClubTeamCareerForm,
  usePlayerClubTeamCareerSubmit,
} from "@/hooks/dashboard/player-club-team-careers";
import { PlayerDetailResponse, PlayerLookupResponse } from "@/types/player";
import { usePlayerDetail } from "@/hooks/dashboard/players";
import {
  PlayerClubTeamCareerEditResponse,
  PlayerClubTeamCareerLookupResponse,
} from "@/types/player-club-team-career";
import PlayerClubTeamCareerHistoryTable from "@/components/players/table/PlayerClubTeamCareerHistoryTable";
import { useCrudFormState } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { ENTITY_CONFIG } from "@/config/entities";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

interface Props {
  playerLookup: PlayerLookupResponse;
  playerClubTeamCareerLookup: PlayerClubTeamCareerLookupResponse;
}

interface ContentProps {
  playerLookup: PlayerLookupResponse;
  playerClubTeamCareerLookup: PlayerClubTeamCareerLookupResponse;
  readyPlayer: PlayerDetailResponse;
  readyCareer: PlayerClubTeamCareerEditResponse;
}

function EditPlayerClubTeamCareerContent({
  playerLookup,
  playerClubTeamCareerLookup,
  readyPlayer,
  readyCareer,
}: ContentProps) {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = usePlayerClubTeamCareerSubmit(
    playerLookup,
    playerClubTeamCareerLookup,
  );

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["playerClubTeamCareer"]["formId"];

  const form = usePlayerClubTeamCareerForm({
    playerClubTeamCareer: readyCareer,
    onSubmit: (payload) =>
      submit({
        playerClubTeamCareerId: readyCareer.id,
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "playerClubTeamCareer", readyPlayer.shortName)}
      columns={1}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      tableTitle="Career History"
      table={<PlayerClubTeamCareerHistoryTable playerLookup={playerLookup} />}
      form={
        <PlayerClubTeamCareerForm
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

export default function EditPlayerClubTeamCareerPage({
  playerLookup,
  playerClubTeamCareerLookup,
}: Props) {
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
            <EditPlayerClubTeamCareerContent
              playerLookup={playerLookup}
              playerClubTeamCareerLookup={playerClubTeamCareerLookup}
              readyPlayer={readyPlayer}
              readyCareer={readyCareer}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
