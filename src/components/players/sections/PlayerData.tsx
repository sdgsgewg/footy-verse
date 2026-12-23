import PlayerProfile from "./profile/PlayerProfile";
import { PlayerProfileResponse } from "@/types/player";
import { PlayerPosition } from "./position";
import SectionHeader from "./SectionHeader";
import { PlayerNationalityListItem } from "@/types/player-nationality";
import { PlayerPositionResponse } from "@/types/player-position";
import { useTranslations } from "next-intl";

interface Props {
  playerProfile: PlayerProfileResponse;
  playerNationalities: PlayerNationalityListItem[];
  playerPositions: PlayerPositionResponse;
}

const PlayerData = ({
  playerProfile,
  playerNationalities,
  playerPositions,
}: Props) => {
  const tData = useTranslations("public.players.data");

  return (
    <section className="overflow-hidden border border-accent">
      <SectionHeader title={tData("title")} />

      <div className="grid grid-cols-1 xl:grid-cols-2">
        <PlayerProfile
          playerProfile={playerProfile}
          playerNationalities={playerNationalities}
        />

        <PlayerPosition
          mainPosition={playerPositions.mainPosition}
          otherPositions={playerPositions.otherPositions}
        />
      </div>
    </section>
  );
};

export default PlayerData;
