import { errorResponse, successResponse } from "@/lib/api/response";
import { getClubTeamOptionsService } from "@/lib/services/club-teams.service";

export async function GET() {
  try {
    const data = await getClubTeamOptionsService();

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
