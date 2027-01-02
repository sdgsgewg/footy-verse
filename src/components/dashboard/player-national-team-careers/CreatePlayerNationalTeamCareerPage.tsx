"use client";

import { usePlayerDetail } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import {
  useCreatePlayerNationalTeamCareerForm,
  usePlayerNationalTeamCareerSubmit,
} from "@/hooks/dashboard/player-national-team-careers";
import CreatePlayerNationalTeamCareerForm from "@/components/forms/player-national-team-careers/CreatePlayerNationalTeamCareerForm";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { PlayerNationalTeamCareerHistoryTable } from "@/components/players/table";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useCrudFormState, useNavigateBackAfterSubmit } from "@/hooks/crud";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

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

  const { submit, isSubmitting } =
    usePlayerNationalTeamCareerSubmit(playerLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    `${ENTITY_CONFIG["player"]["dashboardRoute"]}/${playerLookup.slug}`,
  );

  const formId = ENTITY_CONFIG["playerNationalTeamCareer"]["formId"];

  const form = useCreatePlayerNationalTeamCareerForm({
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
            "playerNationalTeamCareer",
            `${readyPlayer.shortName}`,
          )}
          columns={1}
          tableTitle="National Team History"
          table={
            <PlayerNationalTeamCareerHistoryTable playerLookup={playerLookup} />
          }
          form={
            <CreatePlayerNationalTeamCareerForm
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
