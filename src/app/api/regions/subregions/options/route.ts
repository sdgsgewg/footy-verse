import { errorResponse, successResponse } from "@/lib/api/response";
import { getSubregionOptionsService } from "@/lib/services/regions.service";

export async function GET() {
  try {
    const data = await getSubregionOptionsService();

    return successResponse(data);
  } catch (error: unknown) {
    return errorResponse(error);
  }
}
