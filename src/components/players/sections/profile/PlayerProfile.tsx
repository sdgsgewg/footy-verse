import React from "react";
import { PlayerProfileResponse } from "@/types/player";
import RecordData from "./RecordData";
import PlayerNationalitiesRecordData from "./PlayerNationalitiesRecordData";
import PlayerCurrentClubRecordData from "./PlayerCurrentClubRecordData";
import { PlayerNationalityListItem } from "@/types/player-nationality";
import { useTranslations } from "next-intl";

interface Props {
  playerProfile: PlayerProfileResponse;
  playerNationalities: PlayerNationalityListItem[];
}

const PlayerProfile = ({ playerProfile, playerNationalities }: Props) => {
  const tLabels = useTranslations("public.players.data.profile.labels");

  const {
    fullName,
    dob,
    pob,
    height,
    weight,
    mainPosition,
    preferredFoot,
    currentClubTeam,
    marketValue,
    joinedAt,
    contractExpires,
    lastContractExtension,
  } = playerProfile;

  return (
    <div className="h-full">
      <RecordData label={tLabels("name")} value={fullName} />

      <RecordData label={tLabels("dob")} value={dob} />
      <RecordData label={tLabels("pob")} value={pob} />
      <RecordData label={tLabels("height")} value={height} />
      <RecordData label={tLabels("weight")} value={weight} />
      <RecordData label={tLabels("position")} value={mainPosition} />
      <RecordData label={tLabels("preferredFoot")} value={preferredFoot} />

      {/* Nationalities */}
      {playerNationalities && playerNationalities.length > 0 && (
        <PlayerNationalitiesRecordData nationalities={playerNationalities} />
      )}

      {/* Current Club */}
      {currentClubTeam && (
        <PlayerCurrentClubRecordData club={currentClubTeam} />
      )}

      <RecordData label={tLabels("marketValue")} value={marketValue} />

      <RecordData label={tLabels("joined")} value={joinedAt} />
      <RecordData label={tLabels("contractExpires")} value={contractExpires} />
      <RecordData
        label={tLabels("lastContractExtension")}
        value={lastContractExtension}
      />
    </div>
  );
};

export default PlayerProfile;
