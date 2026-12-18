import React from "react";
import UnsavedChangesGuard from "./UnsavedChangesGuard";

interface Props {
  isDirty?: boolean;
  disableGuard?: boolean;
  children: React.ReactNode;
}

const FormWrapper = ({ isDirty, disableGuard = false, children }: Props) => {
  const shouldGuard = Boolean(isDirty && !disableGuard);

  return (
    <div className="bg-card border border-border/50 shadow-sm rounded-2xl overflow-hidden">
      {shouldGuard && <UnsavedChangesGuard when={shouldGuard} />}

      {children}
    </div>
  );
};

export default FormWrapper;
