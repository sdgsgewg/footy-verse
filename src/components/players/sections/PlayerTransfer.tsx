import SectionHeader from "./SectionHeader";
import { PlayerTransferHistoryTable } from "../table";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerTransfers } from "@/hooks/dashboard/player-transfers";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerTransfer = ({ playerLookup }: Props) => {
  const { tTable } = useDashboardTranslations("playerTransfer");

  const { playerTransfers, loading } = usePlayerTransfers({
    playerId: playerLookup.id,
  });

  return (
    <section>
      <SectionHeader title={tTable("title")} />
      <PlayerTransferHistoryTable
        playerTransfers={playerTransfers}
        loading={loading}
      />
    </section>
  );
};

export default PlayerTransfer;
