"use client";

import { usePlayerProfile, usePlayerSummary } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import PlayerDetailPageLayout from "../layout/detail-page/PlayerDetailPageLayout";
import EntityLoading from "../feedback/loading/EntityLoading";
import ErrorState from "../feedback/ErrorState";
import { usePlayerNationalities } from "@/hooks/dashboard/player-nationalities";
import { usePlayerPositions } from "@/hooks/dashboard/player-positions";

interface Props {
  playerLookup: PlayerLookupResponse;
  returnTo?: string;
}

export default function PlayerDetailPage({ playerLookup, returnTo }: Props) {
  const {
    playerSummary,
    isLoading: isPlayerSummaryLoading,
    error: errorPlayerSummary,
    refetch: refetchPlayerSummary,
  } = usePlayerSummary(playerLookup.id);

  const {
    playerProfile,
    isLoading: isPlayerProfileLoading,
    error: errorPlayerProfile,
    refetch: refetchPlayerProfile,
  } = usePlayerProfile(playerLookup.id);

  const { playerNationalities, isLoading: isPlayerNationalitiesLoading } =
    usePlayerNationalities(playerLookup.id);

  const {
    playerPositions,
    isLoading: isPlayerPositionsLoading,
    error: errorPlayerPositions,
    refetch: refetchPlayerPositions,
  } = usePlayerPositions(playerLookup.id);

  if (!playerSummary && isPlayerSummaryLoading) {
    return <EntityLoading entity="player" />;
  }

  if (!playerSummary && errorPlayerSummary) {
    return <ErrorState onRetry={() => void refetchPlayerSummary()} />;
  }

  if (!playerSummary) {
    return <ErrorState onRetry={() => void refetchPlayerSummary()} />;
  }

  // Initial request is still loading and no cached player data is available yet.
  if (!playerProfile && isPlayerProfileLoading) {
    return <EntityLoading entity="player" />;
  }

  // Initial request failed before any player data could be loaded.
  if (!playerProfile && errorPlayerProfile) {
    return <ErrorState onRetry={() => void refetchPlayerProfile()} />;
  }

  // Fallback: no player data is available even though loading has finished.
  if (!playerProfile) {
    return <ErrorState onRetry={() => void refetchPlayerProfile()} />;
  }

  if (!playerNationalities && isPlayerNationalitiesLoading) {
    return <EntityLoading entity="player" />;
  }

  // Initial request is still loading and no cached player data is available yet.
  if (!playerPositions && isPlayerPositionsLoading) {
    return <EntityLoading entity="player" />;
  }

  // Initial request failed before any player data could be loaded.
  if (!playerPositions && errorPlayerPositions) {
    return <ErrorState onRetry={() => void refetchPlayerPositions()} />;
  }

  // Fallback: no player data is available even though loading has finished.
  if (!playerPositions) {
    return <ErrorState onRetry={() => void refetchPlayerPositions()} />;
  }

  const { shortName } = playerSummary;

  return (
    <PlayerDetailPageLayout
      title={shortName}
      playerLookup={playerLookup}
      playerSummary={playerSummary}
      playerProfile={playerProfile}
      playerNationalities={playerNationalities}
      playerPositions={playerPositions}
      returnTo={returnTo}
    />
  );
}
