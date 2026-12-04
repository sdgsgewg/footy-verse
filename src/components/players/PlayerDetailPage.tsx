"use client";

import { usePlayerDetail, usePlayerSummary } from "@/hooks/dashboard/players";
import { PlayerLookupResponse } from "@/types/player";
import PlayerDetailPageLayout from "../layout/detail-page/PlayerDetailPageLayout";
import EntityLoading from "../feedback/loading/EntityLoading";
import ErrorState from "../feedback/ErrorState";

interface Props {
  playerLookup: PlayerLookupResponse;
  returnTo?: string;
}

export default function PlayerDetailPage({ playerLookup, returnTo }: Props) {
  const {
    playerSummary,
    isLoading: isLoadingPlayerSummary,
    error: errorPlayerSummary,
    refetch: refetchPlayerSummary,
  } = usePlayerSummary(playerLookup.id);

  const {
    player,
    isLoading: isLoadingPlayerDetail,
    error: errorPlayerDetail,
    refetch: refetchPlayerDetail,
  } = usePlayerDetail(playerLookup.id);

  if (!playerSummary && isLoadingPlayerSummary) {
    return <EntityLoading entity="player" />;
  }

  if (!playerSummary && errorPlayerSummary) {
    return <ErrorState onRetry={() => void refetchPlayerSummary()} />;
  }

  if (!playerSummary) {
    return <ErrorState onRetry={() => void refetchPlayerSummary()} />;
  }

  // Initial request is still loading and no cached player data is available yet.
  if (!player && isLoadingPlayerDetail) {
    return <EntityLoading entity="player" />;
  }

  // Initial request failed before any player data could be loaded.
  if (!player && errorPlayerDetail) {
    return <ErrorState onRetry={() => void refetchPlayerDetail()} />;
  }

  // Fallback: no player data is available even though loading has finished.
  if (!player) {
    return <ErrorState onRetry={() => void refetchPlayerDetail()} />;
  }

  const { shortName } = player;

  return (
    <PlayerDetailPageLayout
      title={shortName}
      playerLookup={playerLookup}
      playerSummary={playerSummary}
      player={player}
      returnTo={returnTo}
    />
  );
}
