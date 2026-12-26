import { ROUTES } from "@/constants/routes";
import { NavLink } from "@/types/NavLink";
import { useTranslations } from "next-intl";

export function useNavLinks() {
  const tNav = useTranslations("navigation");

  const navLinks: NavLink[] = [
    { name: tNav("home"), path: ROUTES.HOME },
    { name: tNav("teams"), path: ROUTES.TEAMS.BASE },
    { name: tNav("players"), path: ROUTES.PLAYERS },
    { name: tNav("competitions"), path: ROUTES.COMPETITIONS },
  ];

  return {
    navLinks,
  };
}
