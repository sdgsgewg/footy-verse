import { UpsertClubTeamsInput } from "@/types/club-team";
import {
  deleteClubTeamRepo,
  getClubTeamDetailRepo,
  getClubTeamsForEditRepo,
  getClubTeamLookupRepo,
  getClubTeamOptionsRepo,
  getClubTeamsRepo,
  getClubTeamSummaryRepo,
  upsertClubTeamsRepo,
} from "../repositories/club-teams.repo";
import { idSchema } from "../validations/primitives.schema";
import {
  clubTeamsQuerySchema,
  upsertClubTeamsSchema,
} from "../validations/club-teams/club-teams.schema";

export async function getClubTeamsService(query: unknown) {
  const parsed = clubTeamsQuerySchema.parse(query);

  return getClubTeamsRepo(parsed);
}

export async function getClubTeamOptionsService() {
  return getClubTeamOptionsRepo();
}

export async function getClubTeamsForEditService(clubId: string) {
  const parsedClubId = idSchema.parse(clubId);

  return getClubTeamsForEditRepo(parsedClubId);
}

export async function getClubTeamDetailService(id: string) {
  const parsedId = idSchema.parse(id);

  return getClubTeamDetailRepo(parsedId);
}

export async function getClubTeamSummaryService(id: string) {
  const parsedId = idSchema.parse(id);

  return getClubTeamSummaryRepo(parsedId);
}

export async function getClubTeamLookupService(id: string) {
  const parsedId = idSchema.parse(id);

  return getClubTeamLookupRepo(parsedId);
}

export async function upsertClubTeamsService(
  clubId: string,
  input: UpsertClubTeamsInput,
) {
  const parsedClubId = idSchema.parse(clubId);
  const parsed = upsertClubTeamsSchema.parse(input);

  return upsertClubTeamsRepo(parsedClubId, parsed);
}

export async function deleteClubTeamService(id: string) {
  const parsedId = idSchema.parse(id);

  await deleteClubTeamRepo(parsedId);
}
