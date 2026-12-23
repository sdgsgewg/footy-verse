"use client";

import ErrorState from "@/components/feedback/ErrorState";
import EntityLoading from "@/components/feedback/loading/EntityLoading";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useClubTeams } from "@/hooks/club-teams";
import { useCrudPageTitle } from "@/hooks/crud";
import {
  useClubTeamEdit,
  useClubTeamSubmit,
} from "@/hooks/dashboard/club-teams";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { useRouter } from "@/navigation";
import { ClubLookupResponse } from "@/types/club";
import { useTranslations } from "next-intl";
import { ClubTeamTable } from "../clubs/table";
import ClubTeamForm from "@/components/forms/club-teams/ClubTeamForm";
import { ENTITY_CONFIG } from "@/config/entities";

interface Props {
  clubLookup: ClubLookupResponse;
}

export default function UpsertClubTeamPage({ clubLookup }: Props) {
  const router = useRouter();

  const tTable = useTranslations("dashboard.clubTeams.table");

  const { getTitle } = useCrudPageTitle();

  const { club, isLoading, error, refetch } = useClubDetail(clubLookup.id);

  const { clubTeams, loading: isClubTeamsLoading } = useClubTeams({
    clubId: clubLookup.id,
  });

  const { editClubTeams, isLoading: isEditClubTeamsLoading } = useClubTeamEdit(
    clubLookup.id,
  );

  const { submit, isSubmitting } = useClubTeamSubmit(clubLookup);

  // Initial request is still loading and no cached club data is available yet.
  if (!club && isLoading) {
    return <EntityLoading entity="club" />;
  }

  if (isClubTeamsLoading) {
    return <EntityLoading entity="club" />;
  }

  if (isEditClubTeamsLoading) {
    return <EntityLoading entity="club" />;
  }

  // Initial request failed before any club data could be loaded.
  if (!club && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  // Fallback: no club data is available even though loading has finished.
  if (!club) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <TableFormLayout
      title={getTitle("upsert", "clubTeam", `${club.shortName}`)}
      columns={1}
      tableTitle={tTable("title")}
      table={<ClubTeamTable clubLookup={clubLookup} clubTeams={clubTeams} />}
      form={
        <ClubTeamForm
          clubTeams={editClubTeams}
          loading={isSubmitting}
          onSubmit={(payload) =>
            submit({
              payload,
              onSuccess: () => {
                router.push(
                  `${ENTITY_CONFIG["club"]["dashboardRoute"]}/${club.slug}`,
                );
              },
            })
          }
        />
      }
      backHref={`${ENTITY_CONFIG["club"]["dashboardRoute"]}/${club.slug}`}
    />
  );
}
