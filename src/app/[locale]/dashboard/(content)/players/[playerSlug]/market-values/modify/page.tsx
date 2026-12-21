import { notFound } from "next/navigation";
import { getPlayerLookupService } from "@/lib/services/players.service";
import UpsertPlayerMarketValuePage from "@/components/dashboard/player-market-values/UpsertPlayerMarketValuePage";

export default async function Page({
  params,
}: {
  params: Promise<{ playerSlug: string }>;
}) {
  const { playerSlug } = await params;

  const playerLookup = await getPlayerLookupService(playerSlug);

  if (!playerLookup) {
    return notFound();
  }

  return <UpsertPlayerMarketValuePage playerLookup={playerLookup} />;
}
