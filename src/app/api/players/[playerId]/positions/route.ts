import { errorResponse, successResponse } from "@/lib/api/response";
import { getPlayerPositionsService } from "@/lib/services/player-positions.service";

import { NextRequest } from "next/server";

type PlayerPositionRouteContext = {
  params: Promise<{ playerId: string }>;
};

export async function GET(
  _request: NextRequest,
  context: PlayerPositionRouteContext,
) {
  try {
    const { playerId } = await context.params;

    const data = await getPlayerPositionsService(playerId);

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
