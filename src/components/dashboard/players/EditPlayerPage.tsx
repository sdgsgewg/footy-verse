"use client";

import { usePlayerEdit, usePlayerSubmit } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import PlayerForm from "@/components/forms/players/PlayerForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useNavigateBackAfterSubmit } from "@/hooks/crud/useNavigateBackAfterSubmit";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";

interface Props {
  playerLookup: PlayerLookupResponse;
  redirectTo?: string;
}

export default function EditPlayerPage({ playerLookup, redirectTo }: Props) {
  const router = useRouter();

  const { getTitle } = useCrudPageTitle();

  const { player, isLoading, error, refetch } = usePlayerEdit(playerLookup.id);

  const { submit, isSubmitting } = usePlayerSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["player"]["dashboardRoute"],
  );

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
          title={getTitle("edit", "player")}
          formSize="large"
          form={
            <PlayerForm
              mode="edit"
              player={readyPlayer}
              loading={isSubmitting}
              disableGuard={disableGuard}
              onSubmit={(payload) =>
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
                })
              }
            />
          }
        />
      )}
    </PageStateWrapper>
  );
}
