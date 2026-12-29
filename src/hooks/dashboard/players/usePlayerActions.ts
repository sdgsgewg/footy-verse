import { ROUTES } from "@/constants/routes";
import { useDeletePlayer } from "./useDeletePlayer";
import { useRouter } from "@/navigation";
import { useDeleteAction } from "@/hooks/crud/useDeleteAction";
import { PlayerListItem } from "@/types/player";
import { ENTITY_CONFIG } from "@/config/entities";

interface UsePlayerActionsOptions {
  returnTo?: string;
}

export function usePlayerActions({ returnTo }: UsePlayerActionsOptions = {}) {
  const router = useRouter();

  const deleteMutation = useDeletePlayer();

  const baseRoute = ENTITY_CONFIG["player"]["dashboardRoute"];

  const handleCreate = () => {
    router.push(ROUTES.DASHBOARD.CONTENT.PLAYERS.CREATE);
  };

  const handleView = (player: PlayerListItem) => {
    const playerHref = `${baseRoute}/${player.slug}`;

    if (!returnTo) {
      router.push(playerHref);
      return;
    }

    const params = new URLSearchParams({
      returnTo,
    });

    router.push(`${playerHref}?${params.toString()}`);
  };

  const handleEdit = (player: PlayerListItem) => {
    const playerHref = `${baseRoute}/${player.slug}/edit`;

    if (!returnTo) {
      router.push(playerHref);
      return;
    }

    const params = new URLSearchParams({
      returnTo,
    });

    router.push(`${playerHref}?${params.toString()}`);
  };

  const { handleDelete, getDeleteDescription } = useDeleteAction({
    entity: "player",
    deleteMutation,
    getVariables: (player: PlayerListItem) => ({
      id: player.id,
      data: player,
    }),
    getName: (player) => player.shortName,
  });

  return {
    handleCreate,
    handleView,
    handleEdit,
    handleDelete,
    getDeleteDescription,
  };
}
