"use client";

import ClubForm from "@/components/forms/clubs/ClubForm";
import FormPageLayout from "@/components/layout/dashboard/FormPageLayout";
import { ROUTES } from "@/constants/routes";
import { useNavigateBackAfterSubmit } from "@/hooks/crud";
import { useCrudPageTitle } from "@/hooks/crud/useCrudPageTitle";
import { useClubSubmit } from "@/hooks/dashboard/clubs";

export default function CreateClubPage() {
  const { getTitle } = useCrudPageTitle();

  const { submit, isSubmitting } = useClubSubmit();

  const { disableGuard, navigateBack } = useNavigateBackAfterSubmit(
    ROUTES.DASHBOARD.CONTENT.CLUBS.BASE,
  );

  return (
    <FormPageLayout
      title={getTitle("create", "club")}
      formSize="large"
      form={
        <ClubForm
          mode="create"
          loading={isSubmitting}
          disableGuard={disableGuard}
          onSubmit={(payload) =>
            submit({
              payload,
              onSuccess: navigateBack,
            })
          }
        />
      }
    />
  );
}
