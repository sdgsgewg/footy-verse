import ImageWrapper from "@/components/shared/ImageWrapper";
import { IMAGES } from "@/constants/images";
import { PlayerSummaryResponse } from "@/types/player";
import React from "react";
import RecordData from "../../shared/summary/RecordData";
import ClubCard from "./ClubCard";
import MarketValueCard from "../../shared/summary/MarketValueCard";
import EntitySummaryLayout from "@/components/shared/summary/EntitySummaryLayout";
import { useTranslations } from "next-intl";

interface Props {
  summary: PlayerSummaryResponse;
}

const PlayerSummary = ({ summary }: Props) => {
  const tLabels = useTranslations("public.players.summary.labels");

  const {
    shortName,
    imageUrl,
    shirtNumber,
    dob,
    pob,
    currentNationalityImageUrl,
    currentNationalityName,
    height,
    mainPosition,
    marketValue,
    currentClubTeamImageUrl,
    currentClubTeamName,
    currentNationalTeamImageUrl,
    currentNationalTeamName,
    joinedAt,
    contractEnd,
  } = summary;

  return (
    <EntitySummaryLayout
      title={
        <div className="space-y-1">
          <h1 className="text-4xl font-bold">
            {shirtNumber.clubTeam && (
              <span className="mr-2 text-primary">#{shirtNumber.clubTeam}</span>
            )}
            {shortName}
          </h1>

          <p className="text-muted-foreground">{mainPosition}</p>
        </div>
      }
      image={
        <ImageWrapper
          src={imageUrl ?? IMAGES.COMMON.DEFAULT_PLAYER}
          alt={shortName}
          clickable
          hoverOverlay
          aspectRatio="video"
          className={{
            container: "w-full min-w-72 max-w-72 rounded-lg border",
            image: "object-cover",
          }}
        />
      }
      information={
        <div className="grid grid-cols-3 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-6">
          <RecordData
            label={tLabels("dob")}
            content={{
              text: dob,
            }}
          />

          <RecordData
            label={tLabels("pob")}
            content={{
              text: pob,
            }}
          />

          <RecordData
            label={tLabels("height")}
            content={{
              text: height,
            }}
          />

          <RecordData
            label={tLabels("nationality")}
            content={{
              text: currentNationalityName,
              imageUrl: currentNationalityImageUrl,
            }}
          />

          <RecordData
            label={tLabels("position")}
            content={{
              text: mainPosition,
            }}
          />

          {currentNationalTeamName && (
            <RecordData
              label={tLabels("nationalPlayer")}
              content={{
                text: currentNationalTeamName,
                imageUrl: currentNationalTeamImageUrl,
              }}
            />
          )}
        </div>
      }
      side={
        currentClubTeamName && (
          <ClubCard
            clubTeamImageUrl={currentClubTeamImageUrl}
            clubTeamName={currentClubTeamName}
            joinedAt={joinedAt}
            contractEnd={contractEnd}
          />
        )
      }
      footer={<MarketValueCard value={marketValue} />}
    />
  );
};

export default PlayerSummary;
