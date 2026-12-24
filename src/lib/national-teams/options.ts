import { NationalTeamType } from "@/enums/NationalTeamType";
import { Option } from "@/types/option";
import { getNationalTeamTypeLabel } from "./labels";

type Translate = (key: string) => string;

/**
 *
 * @param t
 * @returns Option[]
 */
export const getNationalTeamTypeOptions = (t: Translate): Option[] =>
  Object.values(NationalTeamType).map((type) => ({
    label: getNationalTeamTypeLabel(type, t),
    value: type,
  }));
