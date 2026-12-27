import { PlayerLookupResponse } from "@/types/player";

import SectionHeader from "./SectionHeader";
import { usePathname, useRouter } from "@/navigation";
import { isDashboardPath } from "@/lib/utils/navigation";
import { ROUTES } from "@/constants/routes";
import { usePlayerClubTeamCareers } from "@/hooks/dashboard/player-club-team-careers";
import { usePlayerNationalTeamCareers } from "@/hooks/dashboard/player-national-teams";
import {
  PlayerClubTeamCareerHistoryTable,
  PlayerNationalTeamCareerHistoryTable,
} from "../table";
import SubsectionHeader from "./SubsectionHeader";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerLookup: PlayerLookupResponse;
}

const PlayerCareerHistory = ({ playerLookup }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const { tTable: tCareerTable } = useDashboardTranslations("playerCareer");

  const { tTable: tClubCareerTable } = useDashboardTranslations(
    "playerClubTeamCareer",
  );

  const { tTable: tNationalTeamCareerTable } = useDashboardTranslations(
    "playerNationalTeamCareer",
  );

  const { playerClubTeamCareers, loading: isPlayerClubTeamCareersLoading } =
    usePlayerClubTeamCareers({ playerId: playerLookup.id });

  const {
    playerNationalTeamCareers,
    loading: isPlayerNationalTeamCareersLoading,
  } = usePlayerNationalTeamCareers({
    playerId: playerLookup.id,
  });

  const handleAddClubCareer = () => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/club-team-careers/create`,
    );
  };

  const handleAddNationalTeamCareer = () => {
    router.push(
      `${ROUTES.DASHBOARD.CONTENT.PLAYERS.BASE}/${playerLookup.slug}/national-team-careers/create`,
    );
  };

  return (
    <div className="w-full">
      <SectionHeader title={tCareerTable("title")} />

      <div className="flex flex-col gap-2">
        {/* Player Club Team Career */}
        <section>
          {isDashboard ? (
            <SubsectionHeader
              title={tClubCareerTable("title")}
              onAdd={handleAddClubCareer}
            />
          ) : (
            <SubsectionHeader title={tClubCareerTable("title")} />
          )}

          <PlayerClubTeamCareerHistoryTable
            playerLookup={playerLookup}
            playerClubTeamCareers={playerClubTeamCareers}
            loading={isPlayerClubTeamCareersLoading}
            showActions={isDashboard}
          />
        </section>

        {/* Player National Team Career */}
        <section>
          {isDashboard ? (
            <SubsectionHeader
              title={tNationalTeamCareerTable("title")}
              onAdd={handleAddNationalTeamCareer}
            />
          ) : (
            <SubsectionHeader title={tNationalTeamCareerTable("title")} />
          )}

          <PlayerNationalTeamCareerHistoryTable
            playerLookup={playerLookup}
            playerNationalTeamCareers={playerNationalTeamCareers}
            loading={isPlayerNationalTeamCareersLoading}
            showActions={isDashboard}
          />
        </section>
      </div>
    </div>
  );
};

export default PlayerCareerHistory;
