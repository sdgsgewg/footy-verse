"use client";

import { useForm } from "@tanstack/react-form";
import { useMemo } from "react";

import { AgeGroup } from "@/enums/AgeGroup";
import { SquadType } from "@/enums/SquadType";

import { ClubTeamEditResponse, UpsertClubTeamsInput } from "@/types/club-team";
import {
  clubTeamFormSchema,
  ClubTeamFormValues,
} from "@/lib/validations/club-teams/club-teams-form.schema";
import { Gender } from "@/enums/Gender";

interface UseClubTeamFormOptions {
  clubTeams?: ClubTeamEditResponse[];
  onSubmit: (payload: UpsertClubTeamsInput) => void;
}

const createEmptyClubTeam = (): ClubTeamFormValues["clubTeams"][number] => ({
  id: null,
  gender: null,
  squad_type: null,
  age_group: null,
});

const createEmptyForm = (): ClubTeamFormValues => ({
  clubTeams: [createEmptyClubTeam()],
});

function mapClubTeams(clubTeams: ClubTeamEditResponse[]): ClubTeamFormValues {
  return {
    clubTeams: clubTeams.map((ct) => ({
      id: ct.id,
      gender: ct.gender as Gender,
      squad_type: ct.squadType as SquadType,
      age_group: ct.ageGroup as AgeGroup,
    })),
  };
}

export function useClubTeamForm({
  clubTeams,
  onSubmit,
}: UseClubTeamFormOptions) {
  const defaultValues = useMemo(
    () =>
      clubTeams && clubTeams.length > 0
        ? mapClubTeams(clubTeams)
        : createEmptyForm(),
    [clubTeams],
  );

  const form = useForm({
    defaultValues,

    validators: {
      onMount: clubTeamFormSchema,
      onChange: clubTeamFormSchema,
      onSubmit: clubTeamFormSchema,
    },

    onSubmit: async ({ value }) => {
      const payload: UpsertClubTeamsInput = value.clubTeams.map((ct) => ({
        id: ct.id,
        gender: ct.gender,
        squad_type: ct.squad_type,
        age_group: ct.age_group,
      }));

      onSubmit(payload);
    },
  });

  return form;
}
