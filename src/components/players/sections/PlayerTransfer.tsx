import { useTranslations } from "next-intl";
import SectionHeader from "./SectionHeader";
import { PlayerTransferHistoryTable } from "../table";
import { PlayerLookupResponse } from "@/types/player";
import { usePlayerTransfers } from "@/hooks/dashboard/player-transfers";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerTransfer = ({ playerLookup }: Props) => {
  const tTransferTable = useTranslations("dashboard.playerTransfers.table");

  const { playerTransfers, loading } = usePlayerTransfers({
    playerId: playerLookup.id,
  });

  return (
    <section>
      <SectionHeader title={tTransferTable("title")} />
      <PlayerTransferHistoryTable
        playerTransfers={playerTransfers}
        loading={loading}
      />
    </section>
  );
};

export default PlayerTransfer;
