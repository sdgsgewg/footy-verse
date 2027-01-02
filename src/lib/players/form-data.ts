import {
  parseJsonField,
  parseNumberField,
  parseStringField,
} from "../api/form-data";

export function getPlayerInputFromFormData(formData: FormData) {
  return {
    image: null as string | null,
    full_name: parseStringField(formData, "full_name"),
    short_name: parseStringField(formData, "short_name"),
    dob: parseStringField(formData, "dob"),
    pob: parseStringField(formData, "pob"),
    preferred_foot: parseStringField(formData, "preferred_foot"),
    height: parseNumberField(formData, "height"),
    weight: parseNumberField(formData, "weight"),
    positions: parseJsonField(formData, "positions", []),
    nationalities: parseJsonField(formData, "nationalities", []),
    market_values: parseJsonField(formData, "market_values", []),
    club_team_careers: parseJsonField(formData, "club_team_careers", []),
    national_team_careers: parseJsonField(
      formData,
      "national_team_careers",
      [],
    ),
  };
}
