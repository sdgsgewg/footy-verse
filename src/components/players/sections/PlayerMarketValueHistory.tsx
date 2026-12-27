import SectionHeader from "./SectionHeader";
import { PlayerLookupResponse } from "@/types/player";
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

  const { handleUpsert } = usePlayerMarketValueActions(playerLookup);

  return (
    <section>
      {isDashboard ? (
        <SectionHeader title={tTable("title")} onUpsert={handleUpsert} />
      ) : (
        <SectionHeader title={tTable("title")} />
      )}

      <PlayerMarketValueHistoryTable playerLookup={playerLookup} />
    </section>
  );
};

export default PlayerMarketValueHistory;
