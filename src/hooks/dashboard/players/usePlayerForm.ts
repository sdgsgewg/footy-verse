"use client";

import { useMemo } from "react";
import { useAppForm } from "@/lib/forms/form-hook";

import { PlayerEditResponse } from "@/types/player";

import { PreferredFoot } from "@/enums/PreferredFoot";

import { ENTITY_CONFIG } from "@/config/entities";
import { getImageUrl } from "@/lib/images/image-url";
import { buildFormData } from "@/lib/forms/buildFormData";

import {
  PlayerFormValues,
  playerFormSchema,
} from "@/lib/validations/players/player-form.schema";
import { TransferType } from "@/enums/TransferType";

interface UsePlayerFormOptions {
  player?: PlayerEditResponse;
  onSubmit: (payload: FormData) => void;
}

const createEmptyPlayerForm = (): PlayerFormValues => ({
  image: null,
  imageUrl: null,

  full_name: "",
  short_name: "",

  dob: "",
  pob: "",

  preferred_foot: "",

  height: null,
  weight: null,

  positions: [],
  nationalities: [],
  market_values: [],
  club_team_careers: [],
  national_team_careers: [],
});

function mapPlayer(player: PlayerEditResponse): PlayerFormValues {
  return {
    image: null,
    imageUrl: getImageUrl(
      "player",
      ENTITY_CONFIG["player"]["storageBucket"],
      player.image,
    ),

    full_name: player.fullName,
    short_name: player.shortName,

    dob: player.dob,
    pob: player.pob,

    preferred_foot: player.preferredFoot as PreferredFoot,

    height: player.height,
    weight: player.weight,

    positions: player.positions.map((pp) => ({
      id: pp.id,
      position_id: pp.positionId,
      display_order: pp.displayOrder,
    })),

    nationalities: player.nationalities.map((pn) => ({
      id: pn.id,
      nation_id: pn.nationId,
      display_order: pn.displayOrder,
    })),

    market_values:
      player.marketValues &&
      player.marketValues.map((pmv) => ({
        id: pmv.id,
        date: pmv.date,
        market_value: pmv.marketValue,
      })),

    club_team_careers: player.clubTeamCareers
      ? player.clubTeamCareers.map((pctc) => ({
          id: pctc.id,
          club_team_id: pctc.clubTeamId,
          player_career_id: pctc.playerCareerId,

          career: {
            id: pctc.career.id,
            joined_at: pctc.career.joinedAt,
            left_at: pctc.career.leftAt,
          },

          transfer: {
            id: pctc.transfer.id,
            from_club_team_id: pctc.transfer.fromClubTeamId,
            to_club_team_id: pctc.transfer.toClubTeamId,
            transfer_type: pctc.transfer.transferType as TransferType,
            transfer_fee: pctc.transfer.transferFee,
            transfer_date: pctc.transfer.transferDate,
          },

          contracts: pctc.contracts.map((pcn) => ({
            id: pcn.id,
            contract_start: pcn.contractStart,
            contract_end: pcn.contractEnd,
            gross_salary: pcn.grossSalary,
            net_salary: pcn.netSalary,
          })),

          shirt_numbers: pctc.shirtNumbers.map((psn) => ({
            id: psn.id,
            shirt_number: psn.shirtNumber,
            start_date: psn.startDate,
            end_date: psn.endDate,
          })),
        }))
      : [],

    national_team_careers: player.nationalTeamCareers
      ? player.nationalTeamCareers.map((pntc) => ({
          id: pntc.id,
          national_team_id: pntc.nationalTeamId,
          player_career_id: pntc.playerCareerId,

          career: {
            id: pntc.career.id,
            joined_at: pntc.career.joinedAt,
            left_at: pntc.career.leftAt,
          },

          shirt_numbers: pntc.shirtNumbers.map((psn) => ({
            id: psn.id,
            shirt_number: psn.shirtNumber,
            start_date: psn.startDate,
            end_date: psn.endDate,
          })),
        }))
      : [],
  };
}

export function usePlayerForm({ player, onSubmit }: UsePlayerFormOptions) {
  const defaultValues = useMemo(
    () => (player ? mapPlayer(player) : createEmptyPlayerForm()),
    [player],
  );

  const form = useAppForm({
    defaultValues,

    validators: {
      onMount: playerFormSchema,
      onChange: playerFormSchema,
      onSubmit: playerFormSchema,
    },

    onSubmit: async ({ value }) => {
      const payload = buildFormData({
        values: {
          full_name: value.full_name,
          short_name: value.short_name,
          dob: value.dob,
          pob: value.pob,
          preferred_foot: value.preferred_foot,
          height: value.height,
          weight: value.weight,
          positions: value.positions,
          nationalities: value.nationalities,
          market_values: value.market_values,
          club_team_careers: value.club_team_careers,
          national_team_careers: value.national_team_careers,
        },
        existingImage: value.imageUrl,
        imageFile: value.image,
      });

      onSubmit(payload);
    },
  });

  return form;
}

export type PlayerForm = ReturnType<typeof usePlayerForm>;
