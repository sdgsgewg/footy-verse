import { useTranslations } from "next-intl";
import SectionHeader from "./SectionHeader";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerMarketValues } from "@/hooks/dashboard/player-market-values";
import PlayerMarketValueHistoryTable from "../table/PlayerMarketValueHistoryTable";
import { usePathname, useRouter } from "@/navigation";
import { ROUTES } from "@/constants/routes";
import { isDashboardPath } from "@/lib/utils/navigation";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerMarketValueHistory = ({ playerLookup }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const tMarketValueTable = useTranslations(
    "dashboard.playerMarketValues.table",
  );

  const { playerMarketValues, loading } = usePlayerMarketValues({
    playerId: playerLookup.id,
  });

  const handleUpsertMarketValue = () => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/market-values/modify`,
    );
  };

  return (
    <section>
      {isDashboard ? (
        <SectionHeader
          title={tMarketValueTable("title")}
          onUpsert={handleUpsertMarketValue}
        />
      ) : (
        <SectionHeader title={tMarketValueTable("title")} />
      )}

      <PlayerMarketValueHistoryTable
        playerMarketValues={playerMarketValues}
        loading={loading}
      />
    </section>
  );
};

export default PlayerMarketValueHistory;
