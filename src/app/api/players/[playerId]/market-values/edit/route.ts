import { errorResponse, successResponse } from "@/lib/api/response";
import { NotFoundError } from "@/lib/errors/http-error";
import { getPlayerMarketValueEditService } from "@/lib/services/player-market-values.service";

type PlayerRouteContext = {
  params: Promise<{ playerId: string }>;
};

export async function GET(_request: Request, context: PlayerRouteContext) {
  try {
    const { playerId } = await context.params;
    const data = await getPlayerMarketValueEditService(playerId);

    if (!data) {
      return errorResponse(new NotFoundError("Player market value not found"));
    }

    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}
