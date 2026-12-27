import { UpsertCompetitionScopeInput } from "@/types/competition-scope";
import { useCreateCompetitionScope } from "./useCreateCompetitionScope";
import { useUpdateCompetitionScope } from "./useUpdateCompetitionScope";
import { useCommonTranslations } from "@/hooks/translations";

interface SubmitOptions {
  id?: string;
  payload: UpsertCompetitionScopeInput;
  onSuccess?: () => void;
}

export function useCompetitionScopeSubmit() {
  const { tCommonActions, tCommonStates } = useCommonTranslations();

  const createMutation = useCreateCompetitionScope();

  const updateMutation = useUpdateCompetitionScope();

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const isCreating = createMutation.isPending;
  const isUpdating = updateMutation.isPending;

  const getButtonText = (isEditing: boolean) => {
    if (isCreating) {
      return tCommonStates("creating");
    }

    if (isUpdating) {
      return tCommonStates("updating");
    }

    return isEditing ? tCommonActions("update") : tCommonActions("create");
  };

  const submit = ({ id, payload, onSuccess }: SubmitOptions) => {
    if (id) {
      updateMutation.mutate(
        {
          id,
          data: payload,
        },
        {
          onSuccess,
        },
      );

      return;
    }

    createMutation.mutate(payload, {
      onSuccess,
    });
  };

  return {
    isSubmitting,
    isCreating,
    isUpdating,
    getButtonText,
    submit,
  };
}
