import { errorResponse, successResponse } from "@/lib/api/response";
import { NotFoundError } from "@/lib/errors/http-error";
import { getNationalTeamSummaryService } from "@/lib/services/national-teams.service";

type ClubTeamRouteContext = {
  params: Promise<{ nationId: string; teamId: string }>;
};

export async function GET(_request: Request, context: ClubTeamRouteContext) {
  try {
    const { teamId } = await context.params;
    const data = await getNationalTeamSummaryService(teamId);

    if (!data) {
      return errorResponse(
        new NotFoundError("National team summary not found"),
      );
    }

    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}
