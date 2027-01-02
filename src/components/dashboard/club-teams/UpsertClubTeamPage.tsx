"use client";

import {
  useCrudFormState,
  useCrudPageTitle,
  useNavigateBackAfterSubmit,
} from "@/hooks/crud";
import {
  useClubTeamForm,
  useClubTeamsForEdit,
  useClubTeamSubmit,
} from "@/hooks/dashboard/club-teams";
import { useClubDetail } from "@/hooks/dashboard/clubs";
import { ClubDetailResponse, ClubLookupResponse } from "@/types/club";
import { ClubTeamTable } from "../clubs/table";
import ClubTeamForm from "@/components/forms/club-teams/ClubTeamForm";
import { ENTITY_CONFIG } from "@/config/entities";
import PageStateWrapper from "@/components/shared/PageStateWrapper";
import { useDashboardTranslations } from "@/hooks/translations";
import { ClubTeamEditResponse } from "@/types/club-team";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";

interface Props {
  clubLookup: ClubLookupResponse;
}

interface ContentProps {
  clubLookup: ClubLookupResponse;
  readyClub: ClubDetailResponse;
  readyClubTeamsForEdit: ClubTeamEditResponse[];
  isInitialLoading?: boolean;
}

function UpsertClubTeamContent({
  clubLookup,
  readyClub,
  readyClubTeamsForEdit,
  isInitialLoading,
}: ContentProps) {
  const { tTable } = useDashboardTranslations("clubTeam");

  const { getTitle } = useCrudPageTitle();
  const { submit, isSubmitting } = useClubTeamSubmit(clubLookup);

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ENTITY_CONFIG["club"]["dashboardRoute"],
  );

  const formId = ENTITY_CONFIG["clubTeam"]["formId"];

  const form = useClubTeamForm({
    clubTeams: readyClubTeamsForEdit,
    onSubmit: (payload) =>
      submit({
        payload,
        onSuccess: navigateBack,
      }),
  });

  const { isDirty, canSubmit } = useCrudFormState({ form });

  return (
    <FormPageLayout
      title={getTitle("upsert", "clubTeam", `${readyClub.shortName}`)}
      columns={1}
      showSubmitButton
      formId={formId}
      loading={isSubmitting}
      submitDisabled={isSubmitting || !canSubmit}
      tableTitle={tTable("title")}
      table={<ClubTeamTable clubLookup={clubLookup} />}
      form={
        <ClubTeamForm
          form={form}
          formId={formId}
          isInitialLoading={isInitialLoading}
          isDirty={isDirty}
          disableGuard={disableGuard}
        />
      }
      backHref={`${ENTITY_CONFIG["club"]["dashboardRoute"]}/${clubLookup.slug}`}
    />
  );
}

export default function UpsertClubTeamPage({ clubLookup }: Props) {
  const {
    club,
    isLoading: isClubLoading,
    error: isClubError,
    refetch: refetchClub,
  } = useClubDetail(clubLookup.id);

  const {
    clubTeamsForEdit,
    isLoading: isClubTeamsForEditLoading,
    error: isClubTeamsForEditError,
    refetch: refetchClubTeamsForEdit,
  } = useClubTeamsForEdit(clubLookup.id);

  return (
    <PageStateWrapper
      entityKey="club"
      data={club}
      isLoading={isClubLoading}
      error={isClubError}
      onRetry={refetchClub}
    >
      {(readyClub) => (
        <PageStateWrapper
          entityKey="clubTeam"
          data={clubTeamsForEdit}
          isLoading={isClubTeamsForEditLoading}
          error={isClubTeamsForEditError}
          onRetry={refetchClubTeamsForEdit}
        >
          {(readyClubTeamsForEdit) => (
            <UpsertClubTeamContent
              clubLookup={clubLookup}
              readyClub={readyClub}
              readyClubTeamsForEdit={readyClubTeamsForEdit}
              isInitialLoading={isClubTeamsForEditLoading}
            />
          )}
        </PageStateWrapper>
      )}
    </PageStateWrapper>
  );
}
