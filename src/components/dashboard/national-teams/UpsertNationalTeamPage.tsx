"use client";

import { useNationalityDetail } from "@/hooks/dashboard/nationalities";
import { NationalityLookupResponse } from "@/types/nationality";
import EntityLoading from "@/components/feedback/loading/EntityLoading";
import ErrorState from "@/components/feedback/ErrorState";
import {
  useNationalTeamEdit,
  useNationalTeamSubmit,
} from "@/hooks/dashboard/national-teams";
import TableFormLayout from "@/components/layout/dashboard/TableFormLayout";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useRouter } from "@/navigation";
import { ENTITY_CONFIG } from "@/config/entities";
import { useTranslations } from "next-intl";
import NationalTeamForm from "@/components/forms/national-teams/NationalTeamForm";
import { useNationalTeams } from "@/hooks/national-teams";
import { NationalTeamTable } from "../nationalities/table";

interface Props {
  nationalityLookup: NationalityLookupResponse;
}

export default function UpsertNationalTeamPage({ nationalityLookup }: Props) {
  const router = useRouter();

  const tTable = useTranslations("dashboard.nationalTeams.table");

  const { getTitle } = useCrudPageTitle();

  const { nationality, isLoading, error, refetch } = useNationalityDetail(
    nationalityLookup.id,
  );

  const { nationalTeams, loading: isNationalTeamsLoading } = useNationalTeams({
    nationId: nationalityLookup.id,
  });

  const { editNationalTeams, isLoading: isEditNationalTeamsLoading } =
    useNationalTeamEdit(nationalityLookup.id);

  const { submit, isSubmitting } = useNationalTeamSubmit(nationalityLookup);

  // Initial request is still loading and no cached nationality data is available yet.
  if (!nationality && isLoading) {
    return <EntityLoading entity="nationality" />;
  }

  if (isNationalTeamsLoading) {
    return <EntityLoading entity="nationality" />;
  }

  if (isEditNationalTeamsLoading) {
    return <EntityLoading entity="nationality" />;
  }

  // Initial request failed before any nationality data could be loaded.
  if (!nationality && error) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  // Fallback: no nationality data is available even though loading has finished.
  if (!nationality) {
    return <ErrorState onRetry={() => void refetch()} />;
  }

  return (
    <TableFormLayout
      title={getTitle("upsert", "nationalTeam", `${nationality.name}`)}
      columns={1}
      tableTitle={tTable("title")}
      table={
        <NationalTeamTable
          nationalityLookup={nationalityLookup}
          nationalTeams={nationalTeams}
        />
      }
      form={
        <NationalTeamForm
          nationalTeams={editNationalTeams}
          loading={isSubmitting}
          onSubmit={(payload) =>
            submit({
              payload,
              onSuccess: () => {
                router.push(
                  `${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationality.slug}`,
                );
              },
            })
          }
        />
      }
      backHref={`${ENTITY_CONFIG["nationality"]["dashboardRoute"]}/${nationality.slug}`}
    />
  );
}
