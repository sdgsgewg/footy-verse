import { ClubTeamFilter } from "@/types/club-team";

export const clubTeamKeys = {
  all: ["club-teams"] as const,

  lists: () => [...clubTeamKeys.all, "list"] as const,

  list: (params?: ClubTeamFilter) => [...clubTeamKeys.lists(), params] as const,

  options: () => [...clubTeamKeys.all, "options"] as const,

  edits: () => [...clubTeamKeys.all, "edit"] as const,

  edit: (clubId: string) => [...clubTeamKeys.edits(), clubId] as const,

  details: () => [...clubTeamKeys.all, "detail"] as const,

  detail: (clubId: string, teamId: string) =>
    [...clubTeamKeys.details(), clubId, teamId] as const,

  summaries: () => [...clubTeamKeys.all, "summary"] as const,

  summary: (clubId: string, teamId: string) =>
    [...clubTeamKeys.summaries(), clubId, teamId] as const,
};
