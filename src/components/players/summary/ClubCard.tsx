import { Card, CardContent } from "@/components/ui/card";
import { IMAGES } from "@/constants/images";
import RecordData from "../../shared/summary/RecordData";
import ImageWrapper from "@/components/shared/ImageWrapper";

interface Props {
  clubTeamImageUrl: string | null;
  clubTeamName: string;
  joinedAt: string | null;
  contractEnd: string | null;
}

const ClubCard = ({
  clubTeamImageUrl,
  clubTeamName,
  joinedAt,
  contractEnd,
}: Props) => {
  return (
    <Card className="w-full max-w-72 lg:max-w-64">
      <CardContent className="flex gap-4">
        <ImageWrapper
          src={clubTeamImageUrl ?? IMAGES.COMMON.DEFAULT_PLAYER}
          alt={clubTeamName}
          clickable
          hoverOverlay
          className={{
            container: "relative h-20 w-20 shrink-0",
            image: "w-full object-contain",
          }}
        />

        <div className="space-y-2">
          <h3 className="font-semibold">{clubTeamName}</h3>

          {joinedAt && (
            <RecordData
              label="Joined"
              content={{
                text: joinedAt,
              }}
            />
          )}

          {contractEnd && (
            <RecordData
              label="Contract End"
              content={{
                text: contractEnd,
              }}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClubCard;
