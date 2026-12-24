import ConfederationCard from "@/components/dashboard/nationalities/summary/ConfederationCard";
import ImageWrapper from "@/components/shared/ImageWrapper";
import {
  EntitySummaryLayout,
  MarketValueCard,
  RecordData,
} from "@/components/shared/summary";
import { AgeGroup } from "@/enums/AgeGroup";
import { Gender } from "@/enums/Gender";
import { getAgeGroupLabel, getGenderLabel } from "@/lib/constants/labels";
import { NationalTeamSummaryResponse } from "@/types/national-team";
import { useTranslations } from "next-intl";

interface Props {
  summary: NationalTeamSummaryResponse;
}

const NationalTeamSummary = ({ summary }: Props) => {
  const t = useTranslations();
  const tCommonLabels = useTranslations("common.labels.summary");

  const {
    imageUrl,
    name,
    gender,
    ageGroup,
    squadSize,
    averageAge,
    foreignersAmount,
    foreignersPercentage,
    confederation,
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
          aspectRatio="video"
          className={{
            container: "w-40 h-fit",
            image: "w-full object-cover",
          }}
        />
      }
      information={
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-x-10 gap-y-6">
          <RecordData
            label={tCommonLabels("gender")}
            content={{
              text: getGenderLabel(gender as Gender, t),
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
        </div>
      }
      side={
        confederation && <ConfederationCard confederation={confederation} />
      }
      footer={
        <MarketValueCard
          value={totalMarketValue}
          subtitle={`${tCommonLabels("totalMarketValue")}`}
        />
      }
    />
  );
};

export default NationalTeamSummary;
