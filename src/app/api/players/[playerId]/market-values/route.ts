import { getQuery } from "@/lib/api/query";
import {
  createdResponse,
  errorResponse,
  successResponse,
} from "@/lib/api/response";
import { authorizeManageContent } from "@/lib/auth/api-authorization";
import {
  getPlayerMarketValuesService,
  upsertPlayerMarketValueService,
} from "@/lib/services/player-market-values.service";
import { PlayerMarketValueFilter } from "@/types/player-market-value";
import { NextRequest } from "next/server";

type PlayerMarketValueRouteContext = {
  params: Promise<{ playerId: string }>;
};

export async function GET(
  request: NextRequest,
  context: PlayerMarketValueRouteContext,
) {
  try {
    const { playerId } = await context.params;

    const query = getQuery<PlayerMarketValueFilter>(request, [
      "startDate",
      "endDate",
    ]);

    const data = await getPlayerMarketValuesService(playerId, query);

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}

export async function POST(
  request: Request,
  context: PlayerMarketValueRouteContext,
) {
  try {
    await authorizeManageContent();

    const { playerId } = await context.params;

    const body = await request.json();
    const data = await upsertPlayerMarketValueService(playerId, body);

    return createdResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
