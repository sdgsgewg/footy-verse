import { errorResponse, successResponse } from "@/lib/api/response";
import { NotFoundError } from "@/lib/errors/http-error";
import { getNationalTeamsForEditService } from "@/lib/services/national-teams.service";

type NationalTeamRouteContext = {
  params: Promise<{ nationId: string }>;
};

export async function GET(
  _request: Request,
  context: NationalTeamRouteContext,
) {
  try {
    const { nationId } = await context.params;
    const data = await getNationalTeamsForEditService(nationId);

    if (!data) {
      return errorResponse(new NotFoundError("National teams not found"));
    }

    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}
