import { NationalTeamQuery } from "@/types/national-team";

export const nationalTeamKeys = {
  all: ["national-teams"] as const,

  lists: () => [...nationalTeamKeys.all, "list"] as const,

  list: (params?: NationalTeamQuery) =>
    [...nationalTeamKeys.lists(), params] as const,

  options: () => [...nationalTeamKeys.all, "options"] as const,

  edits: () => [...nationalTeamKeys.all, "edit"] as const,

  edit: (nationId: string) => [...nationalTeamKeys.edits(), nationId] as const,

  details: () => [...nationalTeamKeys.all, "detail"] as const,

  detail: (nationId: string, teamId: string) =>
    [...nationalTeamKeys.details(), nationId, teamId] as const,

  summaries: () => [...nationalTeamKeys.all, "summary"] as const,

  summary: (nationId: string, teamId: string) =>
    [...nationalTeamKeys.summaries(), nationId, teamId] as const,
};
