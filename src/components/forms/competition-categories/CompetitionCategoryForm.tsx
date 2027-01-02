"use client";

import { TextAreaField, TextField } from "../fields";
import { useCompetitionCategoryForm } from "@/hooks/dashboard/competition-categories";
import { useCrudFormState } from "@/hooks/crud";
import CrudListPageForm from "@/components/templates/crud/CrudListPageForm";
import { useCommonTranslations } from "@/hooks/translations";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  form: ReturnType<typeof useCompetitionCategoryForm>["form"];
  loading?: boolean;
  isEditing: boolean;
  buttonText: string;
  resetForm: () => void;
}

const CompetitionCategoryForm = ({
  form,
  loading = false,
  isEditing,
  buttonText,
  resetForm,
}: Props) => {
  const { tCommonLabels, tCommonPlaceholders } = useCommonTranslations();

  const { isDirty, canSubmit } = useCrudFormState({
    form,
  });

  return (
    <CrudListPageForm
      id={ENTITY_CONFIG["competitionCategory"]["formId"]}
      isDirty={isDirty}
      isEditing={isEditing}
      isSubmitting={loading}
      buttonText={buttonText}
      resetForm={resetForm}
      canSubmit={canSubmit}
      onSubmit={() => form.handleSubmit()}
    >
      <form.Field name="name">
        {(field) => (
          <TextField
            field={field}
            label={tCommonLabels("name")}
            placeholder={tCommonPlaceholders("name")}
            required
          />
        )}
      </form.Field>

      <form.Field name="description">
        {(field) => (
          <TextAreaField
            field={field}
            label={tCommonLabels("description")}
            placeholder={tCommonPlaceholders("description")}
          />
        )}
      </form.Field>
    </CrudListPageForm>
  );
};

export default CompetitionCategoryForm;
