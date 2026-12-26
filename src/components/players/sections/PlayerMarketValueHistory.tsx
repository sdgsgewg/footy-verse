import { useTranslations } from "next-intl";
import SectionHeader from "./SectionHeader";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerMarketValues } from "@/hooks/dashboard/player-market-values";
import PlayerMarketValueHistoryTable from "../table/PlayerMarketValueHistoryTable";
import { usePathname } from "@/navigation";
import { isDashboardPath } from "@/lib/utils/navigation";
import { usePlayerMarketValueActions } from "@/hooks/dashboard/player-market-values/usePlayerMarketValueActions";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerMarketValueHistory = ({ playerLookup }: Props) => {
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const tMarketValueTable = useTranslations(
    "dashboard.playerMarketValues.table",
  );

  const { playerMarketValues, isLoading } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

  const { handleUpsert } = usePlayerMarketValueActions(playerLookup);

  return (
    <section>
      {isDashboard ? (
        <SectionHeader
          title={tMarketValueTable("title")}
          onUpsert={handleUpsert}
        />
      ) : (
        <SectionHeader title={tMarketValueTable("title")} />
      )}

      <PlayerMarketValueHistoryTable
        playerMarketValues={playerMarketValues}
        loading={isLoading}
      />
    </section>
  );
};

export default PlayerMarketValueHistory;
