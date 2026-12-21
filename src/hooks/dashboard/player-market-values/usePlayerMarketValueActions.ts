import { ROUTES } from "@/constants/routes";
import { useRouter } from "@/navigation";
import { PlayerLookupResponse } from "@/types/player";

export function usePlayerMarketValueActions(
  playerLookup: PlayerLookupResponse,
) {
  const router = useRouter();

  const handleCreate = () => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/market-values/create`,
    );
  };

  const handleView = (nationalTeamId: string) => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/market-values/${nationalTeamId}`,
    );
  };

  const handleEdit = (nationalTeamId: string) => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/market-values/${nationalTeamId}/edit`,
    );
  };

  return {
    handleCreate,
    handleView,
    handleEdit,
  };
}
