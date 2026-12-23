import { notFound } from "next/navigation";
import { getNationalityLookupService } from "@/lib/services/nationalities.service";
import UpsertNationalTeamPage from "@/components/dashboard/national-teams/UpsertNationalTeamPage";

export default async function Page({
  params,
}: {
  params: Promise<{ nationSlug: string }>;
}) {
  const { nationSlug } = await params;

  const nationalityLookup = await getNationalityLookupService(nationSlug);

  if (!nationalityLookup) {
    return notFound();
  }

  return <UpsertNationalTeamPage nationalityLookup={nationalityLookup} />;
}
