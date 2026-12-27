import SectionHeader from "./SectionHeader";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerMarketValues } from "@/hooks/dashboard/player-market-values";
import PlayerMarketValueHistoryTable from "../table/PlayerMarketValueHistoryTable";
import { usePathname } from "@/navigation";
import { isDashboardPath } from "@/lib/utils/navigation";
import { usePlayerMarketValueActions } from "@/hooks/dashboard/player-market-values/usePlayerMarketValueActions";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerMarketValueHistory = ({ playerLookup }: Props) => {
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const { tTable } = useDashboardTranslations("playerMarketValue");

  const { playerMarketValues, isLoading } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

  const { handleUpsert } = usePlayerMarketValueActions(playerLookup);

  return (
    <section>
      {isDashboard ? (
        <SectionHeader title={tTable("title")} onUpsert={handleUpsert} />
      ) : (
        <SectionHeader title={tTable("title")} />
      )}

      <PlayerMarketValueHistoryTable
        playerMarketValues={playerMarketValues}
        loading={isLoading}
      />
    </section>
  );
};

export default PlayerMarketValueHistory;
