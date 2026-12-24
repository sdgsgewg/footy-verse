import { useCrudMutation } from "../useCrudMutation";
import { createPosition } from "@/lib/api/position";
import { positionKeys } from "@/lib/react-query/keys/positionKeys";

export function useCreatePosition() {
  return useCrudMutation({
    mutationFn: createPosition,

    invalidateQueries: [
      { queryKey: positionKeys.lists() },
      { queryKey: positionKeys.options() },
    ],

    entityKey: "position",

    action: "create",
  });
}
