import ImageWrapper from "@/components/shared/ImageWrapper";
import {
  EntitySummaryLayout,
  MarketValueCard,
  RecordData,
} from "@/components/shared/summary";
import { AgeGroup } from "@/enums/AgeGroup";
import { SquadType } from "@/enums/SquadType";
import { getSquadTypeLabel } from "@/lib/clubs/labels";
import { getAgeGroupLabel } from "@/lib/constants/labels";
import { ClubTeamSummaryResponse } from "@/types/club-team";
import { useTranslations } from "next-intl";

interface Props {
  summary: ClubTeamSummaryResponse;
}

const ClubTeamSummary = ({ summary }: Props) => {
  const t = useTranslations();
  const tCommonLabels = useTranslations("common.labels.summary");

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
          src={imageUrl}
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
            label={tCommonLabels("squadType")}
            content={{
              text: getSquadTypeLabel(squadType as SquadType, t),
            }}
          />

          <RecordData
            label={tCommonLabels("ageGroup")}
            content={{
              text: getAgeGroupLabel(ageGroup as AgeGroup, t),
            }}
          />

          <RecordData
            label={tCommonLabels("squadSize")}
            content={{
              text: squadSize,
            }}
          />

          <RecordData
            label={tCommonLabels("averageAge")}
            content={{
              text: averageAge,
            }}
          />

          <RecordData
            label={tCommonLabels("foreigners")}
            content={{
              text: `${foreignersAmount} (${foreignersPercentage}%)`,
            }}
          />

          <RecordData
            label={tCommonLabels("nationalTeamPlayers")}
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
          subtitle={`${tCommonLabels("totalMarketValue")}`}
        />
      }
    />
  );
};

export default ClubTeamSummary;
