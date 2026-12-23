import { PositionResponse } from "../position";

export interface PlayerPositionResponse {
  mainPosition: PositionResponse;
  otherPositions: PositionResponse[];
}
