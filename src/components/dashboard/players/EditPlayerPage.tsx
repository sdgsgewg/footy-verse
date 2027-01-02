"use client";

import {
  usePlayerEdit,
  usePlayerForm,
  usePlayerSubmit,
} from "@/hooks/dashboard/players";
import { PlayerEditResponse, PlayerLookupResponse } from "@/types/player";
import PlayerForm from "@/components/forms/players/PlayerForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudFormState } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud/useNavigateBackAfterSubmit";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  playerLookup: PlayerLookupResponse;
  redirectTo?: string;
}

interface ContentProps {
  playerLookup: PlayerLookupResponse;
  readyPlayer: PlayerEditResponse;
  redirectTo?: string;
}

function EditPlayerContent({
  playerLookup,
  readyPlayer,
  redirectTo,
}: ContentProps) {
  const router = useRouter();
  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = usePlayerSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["player"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["player"]["formId"];

  const form = usePlayerForm({
    player: readyPlayer,
    onSubmit: (payload) =>
      submit({
        id: playerLookup.id,
        payload,
        onSuccess: () => {
          if (redirectTo) {
            router.push(redirectTo);
          } else {
            navigateBack();
          }
        },
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("edit", "player", readyPlayer.shortName)}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      form={
        <PlayerForm
          form={form}
          formId={formId}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
    />
  );
}

export default function EditPlayerPage({ playerLookup, redirectTo }: Props) {
  const { player, isLoading, error, refetch } = usePlayerEdit(playerLookup.id);

  return (
    <PageStateWrapper
      entityKey="player"
      data={player}
      isLoading={isLoading}
      error={error}
      onRetry={refetch}
    >
      {(readyPlayer) => (
        <EditPlayerContent
          playerLookup={playerLookup}
          readyPlayer={readyPlayer}
          redirectTo={redirectTo}
        />
      )}
    </PageStateWrapper>
  );
}
