import { ClubTeamResponse } from "@/types/player";
import RecordRow from "./RecordRow";
import ImageWrapper from "@/components/shared/ImageWrapper";

interface PlayerCurrentClubRecordDataProps {
  club: ClubTeamResponse;
}

const PlayerCurrentClubRecordData = ({
  club,
}: PlayerCurrentClubRecordDataProps) => {
  const { imageUrl, name } = club;

  return (
    <RecordRow label="Club">
      <div className="flex flex-row items-center gap-2">
        <ImageWrapper
          src={imageUrl}
          alt={name}
          className={{
            container: "w-7 h-7",
            image: "object-contain",
          }}
        />
        <p>{club.name}</p>
      </div>
    </RecordRow>
  );
};

export default PlayerCurrentClubRecordData;
