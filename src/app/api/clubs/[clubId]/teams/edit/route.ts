import { errorResponse, successResponse } from "@/lib/api/response";
import { NotFoundError } from "@/lib/errors/http-error";
import { getClubTeamsForEditService } from "@/lib/services/club-teams.service";

type ClubTeamRouteContext = {
  params: Promise<{ clubId: string }>;
};

export async function GET(_request: Request, context: ClubTeamRouteContext) {
  try {
    const { clubId } = await context.params;
    const data = await getClubTeamsForEditService(clubId);

    if (!data) {
      return errorResponse(new NotFoundError("Club teams not found"));
    }

    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}
