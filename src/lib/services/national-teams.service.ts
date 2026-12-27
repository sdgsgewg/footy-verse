import { idSchema } from "../validations/primitives.schema";
import {
  nationalTeamsQuerySchema,
  upsertNationalTeamsSchema,
} from "../validations/national-teams/national-teams.schema";
import {
  deleteNationalTeamRepo,
  getNationalTeamDetailRepo,
  getNationalTeamsForEditRepo,
  getNationalTeamLookupRepo,
  getNationalTeamOptionsRepo,
  getNationalTeamsRepo,
  getNationalTeamSummaryRepo,
  upsertNationalTeamsRepo,
} from "../repositories/national-teams.repo";
import { UpsertNationalTeamsInput } from "@/types/national-team";

export async function getNationalTeamsService(query: unknown) {
  const parsed = nationalTeamsQuerySchema.parse(query);

  return getNationalTeamsRepo(parsed);
}

export async function getNationalTeamOptionsService() {
  return getNationalTeamOptionsRepo();
}

export async function getNationalTeamsForEditService(nationId: string) {
  const parsedNationId = idSchema.parse(nationId);

  return getNationalTeamsForEditRepo(parsedNationId);
}

export async function getNationalTeamDetailService(id: string) {
  const parsedId = idSchema.parse(id);

  return getNationalTeamDetailRepo(parsedId);
}

export async function getNationalTeamSummaryService(id: string) {
  const parsedId = idSchema.parse(id);

  return getNationalTeamSummaryRepo(parsedId);
}

export async function getNationalTeamLookupService(id: string) {
  const parsedId = idSchema.parse(id);

  return getNationalTeamLookupRepo(parsedId);
}

export async function upsertNationalTeamsService(
  nationId: string,
  input: UpsertNationalTeamsInput,
) {
  const parsedNationId = idSchema.parse(nationId);
  const parsed = upsertNationalTeamsSchema.parse(input);

  return upsertNationalTeamsRepo(parsedNationId, parsed);
}

export async function deleteNationalTeamService(id: string) {
  const parsedId = idSchema.parse(id);

  await deleteNationalTeamRepo(parsedId);
}
