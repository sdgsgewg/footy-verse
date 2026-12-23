import RecordRow from "./RecordRow";
import ImageWrapper from "@/components/shared/ImageWrapper";
import { PlayerNationalityListItem } from "@/types/player-nationality";
import { useTranslations } from "next-intl";

interface PlayerNationalitiesRecordDataProps {
  nationalities: PlayerNationalityListItem[];
}

const PlayerNationalitiesRecordData = ({
  nationalities,
}: PlayerNationalitiesRecordDataProps) => {
  const tLabels = useTranslations("public.players.data.profile.labels");

  return (
    <RecordRow label={tLabels("nationality")}>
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
