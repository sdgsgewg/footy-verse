import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { PlayerLookupResponse } from "@/types/player";

export function usePlayerMarketValueActions(
  playerLookup: PlayerLookupResponse,
) {
  const router = useRouter();

  const handleUpsert = () => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/market-values/modify`,
    );
  };

  return {
    handleUpsert,
  };
}
