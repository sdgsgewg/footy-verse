import React from "react";
import UnsavedChangesGuard from "./UnsavedChangesGuard";
import { cn } from "@/lib/utils";

interface Props {
  isDirty?: boolean;
  disableGuard?: boolean;
  className?: string;
  children: React.ReactNode;
}

const FormWrapper = ({
  isDirty,
  disableGuard = false,
  className,
  children,
}: Props) => {
  const shouldGuard = Boolean(isDirty && !disableGuard);

  return (
    <>
      {shouldGuard && <UnsavedChangesGuard when={shouldGuard} />}

      <div className={cn("", `${className}`)}>{children}</div>
    </>
  );
};

export default FormWrapper;
