"use client";

import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";

import {
  PlayerMarketValueEditResponse,
  UpsertPlayerMarketValueInput,
} from "@/types/player-market-value";
import {
  playerMarketValueFormSchema,
  PlayerMarketValueFormValues,
} from "@/lib/validations/player-market-values/player-market-values-form.schema";

interface UsePlayerMarketValueFormOptions {
  playerMarketValues?: PlayerMarketValueEditResponse[];
  onSubmit: (payload: UpsertPlayerMarketValueInput) => void;
}

const createEmptyMarketValue =
  (): PlayerMarketValueFormValues["marketValues"][number] => ({
    id: null,
    date: "",
    market_value: null,
  });

const createEmptyForm = (): PlayerMarketValueFormValues => ({
  marketValues: [createEmptyMarketValue()],
});

function mapPlayerMarketValues(
  playerMarketValues: PlayerMarketValueEditResponse[],
): PlayerMarketValueFormValues {
  return {
    marketValues: playerMarketValues.map((pmv) => ({
      ...pmv,
      market_value: pmv.marketValue,
    })),
  };
}

export function usePlayerMarketValueForm({
  playerMarketValues,
  onSubmit,
}: UsePlayerMarketValueFormOptions) {
  const defaultValues = useMemo(
    () =>
      playerMarketValues && playerMarketValues.length > 0
        ? mapPlayerMarketValues(playerMarketValues)
        : createEmptyForm(),
    [playerMarketValues],
  );

  const form = useForm({
    defaultValues,

    validators: {
      onMount: playerMarketValueFormSchema,
      onChange: playerMarketValueFormSchema,
      onSubmit: playerMarketValueFormSchema,
    },

    onSubmit: async ({ value }) => {
      const payload: UpsertPlayerMarketValueInput = value.marketValues.map(
        (mv) => ({
          id: mv.id,
          date: mv.date,
          market_value: mv.market_value,
        }),
      );

      onSubmit(payload);
    },
  });

  return form;
}

export type UpsertPlayerMarketValueForm = ReturnType<
  typeof usePlayerMarketValueForm
>;
