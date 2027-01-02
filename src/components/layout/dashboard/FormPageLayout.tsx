import React from "react";
import { CrudPageHeader } from "../../templates/crud/CrudPageHeader";
import { cn } from "@/lib/utils";
import SectionHeader from "@/components/players/sections/SectionHeader";

interface Props {
  title: string;

  columns?: 1 | 2;

  tableTitle?: string;
  table?: React.ReactNode;

  form: React.ReactNode;

  onBack?: () => void;
  backHref?: string;

  showSubmitButton?: boolean;
  formId?: string;
  loading?: boolean;
  submitDisabled?: boolean;
}

const FormPageLayout = ({
  title,
  columns,
  tableTitle,
  table,
  form,
  onBack,
  backHref,
  showSubmitButton = false,
  formId,
  loading = false,
  submitDisabled = false,
}: Props) => {
  return (
    <div className="space-y-4">
      <CrudPageHeader
        title={title}
        showBackButton
        onBack={onBack}
        backHref={backHref}
        showSubmitButton={showSubmitButton}
        formId={formId}
        loading={loading}
        disabled={submitDisabled}
      />

      {columns && tableTitle && table ? (
        <div
          className={cn(
            "grid gap-4",
            columns === 1 ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2",
          )}
        >
          <div className={cn("", columns === 1 ? "" : "lg:grid-cols-6")}>
            <SectionHeader title={tableTitle} />
            {table}
          </div>

          <div className={cn("", columns === 1 ? "" : "lg:grid-cols-6")}>
            {form}
          </div>
        </div>
      ) : (
        form
      )}
    </div>
  );
};

export default FormPageLayout;
