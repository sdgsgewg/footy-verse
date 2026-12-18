import ImageWrapper from "@/components/shared/ImageWrapper";
import EntitySummaryLayout from "@/components/shared/summary/EntitySummaryLayout";
import MarketValueCard from "@/components/shared/summary/MarketValueCard";
import RecordData from "@/components/shared/summary/RecordData";
import { IMAGES } from "@/constants/images";
import { AgeGroup } from "@/enums/AgeGroup";
import { SquadType } from "@/enums/SquadType";
import { getSquadTypeLabel } from "@/lib/clubs/labels";
import { getAgeGroupLabel } from "@/lib/constants/labels";
import { ClubTeamDetailResponse } from "@/types/club-team";
import { useTranslations } from "next-intl";

interface Props {
  summary: ClubTeamDetailResponse;
}

const ClubTeamSummary = ({ summary }: Props) => {
  const t = useTranslations();
  const tCommon = useTranslations("common");

  const {
    imageUrl,
    name,
    squadType,
    ageGroup,
    squadSize,
    averageAge,
    foreignersAmount,
    foreignersPercentage,
    seniorNationalTeamPlayers,
    totalMarketValue,
  } = summary;

  return (
    <EntitySummaryLayout
      title={<h1 className="text-4xl font-bold">{name}</h1>}
      image={
        <ImageWrapper
          src={imageUrl ?? IMAGES.COMMON.DEFAULT_CLUB}
          alt={name}
          clickable
          hoverOverlay
          aspectRatio="square"
          className={{
            container: "w-40",
            image: "object-contain",
          }}
        />
      }
      information={
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-x-10 gap-y-6">
          <RecordData
            label={tCommon("labels.squadType")}
            content={{
              text: getSquadTypeLabel(squadType as SquadType, t),
            }}
          />

          <RecordData
            label={tCommon("labels.ageGroup")}
            content={{
              text: getAgeGroupLabel(ageGroup as AgeGroup, t),
            }}
          />

          <RecordData
            label={tCommon("labels.squadSize")}
            content={{
              text: squadSize,
            }}
          />

          <RecordData
            label={tCommon("labels.averageAge")}
            content={{
              text: averageAge,
            }}
          />

          <RecordData
            label={tCommon("labels.foreigners")}
            content={{
              text: `${foreignersAmount} (${foreignersPercentage}%)`,
            }}
          />

          <RecordData
            label={tCommon("labels.nationalTeamPlayers")}
            content={{
              text: seniorNationalTeamPlayers.toString(),
            }}
          />
        </div>
      }
      side={<></>}
      footer={
        <MarketValueCard
          value={totalMarketValue}
          subtitle={`${tCommon("labels.totalMarketValue")}`}
        />
      }
    />
  );
};

export default ClubTeamSummary;
