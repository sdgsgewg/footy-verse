import z from "zod";

export type FormMode = "create" | "edit" | "upsert";

export type FormErrors<T extends string = string> = Partial<Record<T, string>>;

export type EntityFormOptions<
  TForm extends Record<string, unknown>,
  TField extends keyof TForm & string,
> = {
  initialValue: TForm;

  schema: z.ZodType<TForm>;

  dirtyFields: readonly TField[];

  requiredFields: readonly TField[];

  buildPayload: (form: TForm) => FormData;
};

export type FormState<T> = T & {
  imageFile: File | null;
  previewUrl: string | null;
};

export interface FormFieldApi<TValue, TSetValue = TValue> {
  name: string;
  state: {
    value: TValue;
    meta: {
      isTouched: boolean;
      isValid: boolean;
      errors: Array<{ message?: string } | undefined>;
    };
  };
  handleChange: (value: TSetValue) => void;
  handleBlur: () => void;
}
