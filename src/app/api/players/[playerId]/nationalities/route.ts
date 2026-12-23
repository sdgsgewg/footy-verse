import { errorResponse, successResponse } from "@/lib/api/response";
import { getPlayerNationalitiesService } from "@/lib/services/player-nationalities.service";
import { NextRequest } from "next/server";

type PlayerNationalityRouteContext = {
  params: Promise<{ playerId: string }>;
};

export async function GET(
  _request: NextRequest,
  context: PlayerNationalityRouteContext,
) {
  try {
    const { playerId } = await context.params;

    const data = await getPlayerNationalitiesService(playerId);

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
