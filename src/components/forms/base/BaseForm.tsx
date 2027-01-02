"use client";

import React from "react";
import FormWrapper from "./FormWrapper";

interface BaseFormProps {
  id: string;
  isDirty?: boolean;
  disableGuard?: boolean;
  onSubmit: () => void;
  className?: string;
  wrapperClassName?: string;
  children: React.ReactNode;
}

const BaseForm = ({
  id,
  isDirty,
  disableGuard = false,
  onSubmit,
  className,
  wrapperClassName,
  children,
}: BaseFormProps) => {
  return (
    <FormWrapper
      isDirty={isDirty}
      disableGuard={disableGuard}
      className={wrapperClassName}
    >
      <form
        id={id}
        className={className}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        {children}
      </form>
    </FormWrapper>
  );
};

export default BaseForm;
