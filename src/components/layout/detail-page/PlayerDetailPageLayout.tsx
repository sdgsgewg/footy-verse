import DetailPageLayout from "./DetailPageLayout";
import {
  PlayerDetailResponse,
  PlayerLookupResponse,
  PlayerSummaryResponse,
} from "@/types/player";
import PlayerCareerHistory from "@/components/players/sections/PlayerCareerHistory";
import PlayerSummary from "@/components/players/summary/PlayerSummary";
import PlayerData from "@/components/players/sections/PlayerData";
import PlayerTransfer from "@/components/players/sections/PlayerTransfer";
import PlayerShirtNumber from "@/components/players/sections/PlayerShirtNumber";
import PlayerMarketValueHistory from "@/components/players/sections/PlayerMarketValueHistory";

interface Props {
  title: string;
  playerLookup: PlayerLookupResponse;
  playerSummary: PlayerSummaryResponse;
  player: PlayerDetailResponse;
  returnTo?: string;
}

const PlayerDetailPageLayout = ({
  title,
  playerLookup,
  playerSummary,
  player,
  returnTo,
}: Props) => {
  const summary = <PlayerSummary summary={playerSummary} />;

  const content = (
    <>
      {/* Profile + Position */}
      <PlayerData player={player} />

      {/* Player Market Value History */}
      <PlayerMarketValueHistory playerLookup={playerLookup} />

      {/* Player Club and National Team Career */}
      <PlayerCareerHistory playerLookup={playerLookup} />

      {/* Player Transfer History */}
      <PlayerTransfer playerLookup={playerLookup} />

      {/* Player Shirt Number History */}
      <PlayerShirtNumber playerLookup={playerLookup} />
    </>
  );

  return (
    <DetailPageLayout
      title={title}
      summary={summary}
      content={content}
      returnTo={returnTo}
    />
  );
};

export default PlayerDetailPageLayout;
