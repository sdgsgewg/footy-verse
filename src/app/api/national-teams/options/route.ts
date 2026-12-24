import { errorResponse, successResponse } from "@/lib/api/response";
import { getNationalTeamOptionsService } from "@/lib/services/national-teams.service";

export async function GET() {
  try {
    const data = await getNationalTeamOptionsService();

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
