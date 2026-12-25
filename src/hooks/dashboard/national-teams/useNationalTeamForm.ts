"use client";

import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";

import { AgeGroup } from "@/enums/AgeGroup";
import { Gender } from "@/enums/Gender";
import { NationalTeamType } from "@/enums/NationalTeamType";

import {
  NationalTeamEditResponse,
  UpsertNationalTeamsInput,
} from "@/types/national-team";
import {
  nationalTeamFormSchema,
  NationalTeamFormValues,
} from "@/lib/validations/national-teams/national-teams-form.schema";

interface UseNationalTeamFormOptions {
  nationalTeams?: NationalTeamEditResponse[];
  onSubmit: (payload: UpsertNationalTeamsInput) => void;
}

const createEmptyNationalTeam =
  (): NationalTeamFormValues["nationalTeams"][number] => ({
    id: null,
    gender: null,
    age_group: null,
    team_type: null,
  });

const createEmptyForm = (): NationalTeamFormValues => ({
  nationalTeams: [createEmptyNationalTeam()],
});

function mapNationalTeams(
  nationalTeams: NationalTeamEditResponse[],
): NationalTeamFormValues {
  return {
    nationalTeams: nationalTeams.map((nt) => ({
      id: nt.id,
      gender: nt.gender as Gender,
      age_group: nt.ageGroup as AgeGroup,
      team_type: nt.teamType as NationalTeamType,
    })),
  };
}

export function useNationalTeamForm({
  nationalTeams,
  onSubmit,
}: UseNationalTeamFormOptions) {
  const defaultValues = useMemo(
    () =>
      nationalTeams && nationalTeams.length > 0
        ? mapNationalTeams(nationalTeams)
        : createEmptyForm(),
    [nationalTeams],
  );

  const form = useForm({
    defaultValues,

    validators: {
      onMount: nationalTeamFormSchema,
      onChange: nationalTeamFormSchema,
      onSubmit: nationalTeamFormSchema,
    },

    onSubmit: async ({ value }) => {
      const payload: UpsertNationalTeamsInput = value.nationalTeams.map(
        (nt) => ({
          id: nt.id,
          gender: nt.gender,
          age_group: nt.age_group,
          team_type: nt.team_type,
        }),
      );

      onSubmit(payload);
    },
  });

  return form;
}
