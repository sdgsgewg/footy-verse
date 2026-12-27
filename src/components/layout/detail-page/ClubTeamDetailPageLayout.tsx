import DetailPageLayout from "./DetailPageLayout";
import SectionHeader from "@/components/players/sections/SectionHeader";
import PlayerTable from "@/components/shared/tables/PlayerTable";
import { useGroupedPlayers } from "@/hooks/players";
import { flattenGroupedPlayers } from "@/lib/players/player.util";
import { ClubTeamSummaryResponse } from "@/types/club-team";
import ClubTeamSummary from "@/components/dashboard/club-teams/summary/ClubTeamSummary";
import { getSquadDepth } from "@/lib/teams/squad-depth";
import SquadDepthPitch from "@/components/teams/squad-depth/SquadDepthPitch";
import { SquadDepthPitchSkeleton } from "@/components/teams/squad-depth";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  clubTeamSummary: ClubTeamSummaryResponse;
  returnTo: string;
}

const ClubTeamDetailPageLayout = ({ clubTeamSummary, returnTo }: Props) => {
  const { tTable: tPlayerTable } = useDashboardTranslations("player");

  const { id, name } = clubTeamSummary;

  const { groupedPlayers, isLoading: isPlayersLoading } = useGroupedPlayers({
    clubTeamId: id,
  });

  const summary = <ClubTeamSummary summary={clubTeamSummary} />;

  const players = flattenGroupedPlayers(groupedPlayers);

  const squadDepth = getSquadDepth(groupedPlayers);

  const content = (
    <>
      {/* Squad Depth */}
      {(isPlayersLoading || players.length > 0) && (
        <section className="w-full">
          <SectionHeader title="Squad Depth" />

          {isPlayersLoading ? (
            <SquadDepthPitchSkeleton />
          ) : (
            <SquadDepthPitch squadDepth={squadDepth} />
          )}
        </section>
      )}

      {/* Player List in Table */}
      <section>
        <SectionHeader title={tPlayerTable("title")} />
        <PlayerTable
          players={players}
          returnTo={returnTo}
          visibleColumns={[
            "shirtNumber",
            "player",
            "dob",
            "nationality",
            "marketValue",
          ]}
        />
      </section>
    </>
  );

  return <DetailPageLayout title={name} summary={summary} content={content} />;
};

export default ClubTeamDetailPageLayout;
