import {
  DbPlayerPositionListRpcRow,
  PlayerPositionResponse,
} from "@/types/player-position";

export function mapPlayerPositionResponse(
  playerPositions: DbPlayerPositionListRpcRow[],
): PlayerPositionResponse {
  const mainPosition = playerPositions.filter(
    (pp) => pp.display_order === 1,
  )[0];

  const otherPositions = playerPositions.filter((pp) => pp.display_order > 1);

  return {
    mainPosition: {
      id: mainPosition.position_id,
      name: mainPosition.position_name,
      displayOrder: mainPosition.position_display_order,
      category: {
        id: mainPosition.position_category_id,
        name: mainPosition.position_category_name,
        displayOrder: mainPosition.position_category_display_order,
      },
    },
    otherPositions: otherPositions.map((op) => ({
      id: op.position_id,
      name: op.position_name,
      displayOrder: op.position_display_order,
      category: {
        id: op.position_category_id,
        name: op.position_category_name,
        displayOrder: op.position_category_display_order,
      },
    })),
  };
}
