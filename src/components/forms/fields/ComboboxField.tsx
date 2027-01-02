"use client";

import * as React from "react";
import type { FormFieldApi } from "@/types/form";
import { Check, ChevronDown, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";

import { Option } from "@/types/option";
import { Entity } from "@/config/entities";
import { ComboboxFieldImage } from "@/components/shared/fields";
import { useCommonTranslations } from "@/hooks/translations";

interface ComboboxFieldProps<
  TValue extends string | null | undefined = string | null | undefined,
> {
  field: FormFieldApi<TValue>;
  entityKey: Entity;

  label?: string;

  options: Option[];

  placeholder?: string;

  disabled?: boolean;
  loading?: boolean;
  required?: boolean;

  className?: string;
}

const ComboboxField = <
  TValue extends string | null | undefined = string | null | undefined,
>({
  field,
  entityKey,
  label,

  options,

  placeholder = "Select option",

  disabled = false,
  loading = false,
  required = false,

  className,
}: ComboboxFieldProps<TValue>) => {
  const { tCommon, tCommonActions, tCommonStates, tEntities } =
    useCommonTranslations();

  const searchPlaceholder = tCommon("form.fields.combobox.searchEntity", {
    entity: tEntities(entityKey).toLowerCase(),
  });

  const emptyMessage = tCommon("form.fields.combobox.noEntityFound", {
    entity: tEntities(entityKey).toLowerCase(),
  });

  const [open, setOpen] = React.useState(false);

  const value = field.state.value as string | null | undefined;

  const normalizeSearch = (value: string): string => {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  const selectedOption = options.find((item) => item.value === value);

  const handleClear = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();

    field.handleChange(null as TValue);
    field.handleBlur();
  };

  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <Field data-invalid={isInvalid} className={cn(className)}>
      {label && (
        <FieldLabel htmlFor={field.name}>
          {label}
          {required && <span className="text-destructive">*</span>}
        </FieldLabel>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <div className="relative w-full">
          <PopoverTrigger asChild>
            <Button
              id={field.name}
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              aria-invalid={isInvalid}
              disabled={disabled || loading}
              className={cn(
                "w-full justify-between rounded-xl font-normal",
                value != null && !disabled && !loading && "pr-8",
              )}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                {selectedOption?.imageUrl && selectedOption.imageUrl !== "" && (
                  <ComboboxFieldImage
                    src={selectedOption.imageUrl}
                    alt={selectedOption.label}
                    entityKey={entityKey}
                  />
                )}

                <span className="truncate">
                  {loading
                    ? tCommonStates("loading")
                    : (selectedOption?.label ?? placeholder)}
                </span>
              </div>

              {loading ? (
                <Loader2 className="ml-2 h-4 w-4 shrink-0 animate-spin opacity-50" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              )}
            </Button>
          </PopoverTrigger>

          {value != null && !disabled && !loading && (
            <button
              type="button"
              aria-label={tCommonActions("clear")}
              onClick={handleClear}
              className="absolute right-2 top-1/2 z-10 flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <PopoverContent
          align="start"
          className="w-[--radix-popover-trigger-width] p-0"
        >
          <Command
            filter={(value, search) => {
              return normalizeSearch(value).includes(normalizeSearch(search))
                ? 1
                : 0;
            }}
          >
            <CommandInput placeholder={searchPlaceholder} />

            <CommandList className="max-h-60 overflow-y-auto">
              <CommandEmpty>{emptyMessage}</CommandEmpty>

              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => {
                      field.handleChange(option.value as TValue);
                      field.handleBlur();
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === option.value ? "opacity-100" : "opacity-0",
                      )}
                    />

                    <div className="flex items-center gap-2">
                      {option.imageUrl && option.imageUrl !== "" && (
                        <ComboboxFieldImage
                          src={option.imageUrl}
                          alt={option.label}
                          entityKey={entityKey}
                        />
                      )}

                      <span>{option.label}</span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {isInvalid && <FieldError errors={field.state.meta.errors} />}
    </Field>
  );
};

export default ComboboxField;
