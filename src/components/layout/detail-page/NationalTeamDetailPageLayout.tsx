import DetailPageLayout from "./DetailPageLayout";
import { NationalTeamSummaryResponse } from "@/types/national-team";
import NationalTeamSummary from "@/components/dashboard/national-teams/summary/NationalTeamSummary";
import SectionHeader from "@/components/players/sections/SectionHeader";
import PlayerTable from "@/components/shared/tables/PlayerTable";
import { useGroupedPlayers } from "@/hooks/players";
import { flattenGroupedPlayers } from "@/lib/players/player.util";
import SquadDepthPitch from "@/components/teams/squad-depth/SquadDepthPitch";
import { getSquadDepth } from "@/lib/teams/squad-depth";
import { SquadDepthPitchSkeleton } from "@/components/teams/squad-depth";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  nationalTeamSummary: NationalTeamSummaryResponse;
  returnTo: string;
}

const NationalTeamDetailPageLayout = ({
  nationalTeamSummary,
  returnTo,
}: Props) => {
  const { tTable: tPlayerTable } = useDashboardTranslations("player");

  const { id, name } = nationalTeamSummary;

  const { groupedPlayers, isLoading: isPlayersLoading } = useGroupedPlayers({
    nationalTeamId: id,
  });

  const summary = <NationalTeamSummary summary={nationalTeamSummary} />;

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

      <section>
        <SectionHeader title={tPlayerTable("title")} />
        <PlayerTable
          players={players}
          returnTo={returnTo}
          visibleColumns={[
            "shirtNumber",
            "player",
            "dob",
            "club",
            "marketValue",
          ]}
        />
      </section>
    </>
  );

  return <DetailPageLayout title={name} summary={summary} content={content} />;
};

export default NationalTeamDetailPageLayout;
