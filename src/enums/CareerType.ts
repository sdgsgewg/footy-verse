export enum CareerType {
  CLUB_TEAM = "CLUB_TEAM",
  NATIONAL_TEAM = "NATIONAL_TEAM",
}

export const CareerTypeLabels: Record<CareerType, string> = {
  [CareerType.CLUB_TEAM]: "Club Team",
  [CareerType.NATIONAL_TEAM]: "National Team",
};
