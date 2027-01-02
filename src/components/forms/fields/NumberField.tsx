"use client";

import { NumericFormat } from "react-number-format";
import { Input } from "@/components/ui/input";
import type { FormFieldApi } from "@/types/form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";

interface NumberFieldProps<TValue extends number | null | undefined = number | null> {
  field: FormFieldApi<TValue>;

  label: string;
  placeholder?: string;

  required?: boolean;
  readOnly?: boolean;
  disabled?: boolean;

  thousandSeparator?: string | boolean;
  decimalScale?: number;
  allowNegative?: boolean;

  className?: string;
  hideLabel?: boolean;
}

export default function NumberField<
  TValue extends number | null | undefined = number | null,
>({
  field,
  label,
  placeholder,
  required,
  readOnly,
  disabled,
  thousandSeparator = ",",
  decimalScale,
  allowNegative = false,
  className,
  hideLabel = false,
}: NumberFieldProps<TValue>) {
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel
        htmlFor={field.name}
        className={hideLabel ? "sr-only" : undefined}
      >
        {label}
        {!hideLabel && required && <span className="text-destructive">*</span>}
      </FieldLabel>

      <NumericFormat
        id={field.name}
        name={field.name}
        customInput={Input}
        aria-invalid={isInvalid}
        value={field.state.value ?? ""}
        placeholder={placeholder}
        readOnly={readOnly}
        disabled={disabled}
        thousandSeparator={thousandSeparator}
        decimalScale={decimalScale}
        allowNegative={allowNegative}
        allowLeadingZeros={false}
        className={className}
        onValueChange={({ floatValue }) => {
          field.handleChange((floatValue ?? null) as TValue);
        }}
      />

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
}
