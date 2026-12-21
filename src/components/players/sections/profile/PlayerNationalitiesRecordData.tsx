import { NationalityResponse } from "@/types/player";
import RecordRow from "./RecordRow";
import ImageWrapper from "@/components/shared/ImageWrapper";

interface PlayerNationalitiesRecordDataProps {
  nationalities: NationalityResponse[];
}

const PlayerNationalitiesRecordData = ({
  nationalities,
}: PlayerNationalitiesRecordDataProps) => {
  return (
    <RecordRow label="Nationality">
      <div className="flex flex-col gap-1.5">
        {nationalities.map((nation, index) => (
          <div key={index} className="flex flex-row items-center gap-2">
            <ImageWrapper
              src={nation.imageUrl}
              alt={nation.name}
              className={{
                container: "w-7 h-5 rounded-sm border",
                image: "object-cover",
              }}
            />
            <p>{nation.name}</p>
          </div>
        ))}
      </div>
    </RecordRow>
  );
};

export default PlayerNationalitiesRecordData;
