"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import {
  usePlayerClubTeamCareerForm,
  usePlayerClubTeamCareerSubmit,
} from "@/hooks/dashboard/player-club-team-careers";
import PlayerClubTeamCareerForm from "@/components/forms/player-club-team-careers/PlayerClubTeamCareerForm";
import { useCrudFormState } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerClubTeamCareerHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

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

  const { submit, isSubmitting } = usePlayerClubTeamCareerSubmit(playerLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["playerClubTeamCareer"]["formId"];

  const form = usePlayerClubTeamCareerForm({
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <PageStateWrapper
      entityKey="player"
      data={player}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyPlayer) => (
        <FormPageLayout
          title={getTitle(
            "create",
            "playerClubTeamCareer",
            `${readyPlayer.shortName}`,
          )}
          columns={1}
          tableTitle="Career History"
          table={
            <PlayerClubTeamCareerHistoryTable playerLookup={playerLookup} />
          }
          form={
            <PlayerClubTeamCareerForm
              form={form}
              formId={formId}
              isDirty={isDirty}
              disableGuard={disableGuard}
            />
          }
          backHref={`${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`}
          showSubmitButton
          formId={formId}
          loading={isSubmitting}
          submitDisabled={isSubmitting || !canSubmit}
        />
      )}
    </PageStateWrapper>
  );
}
