"use client";

import { PlayerForm as PlayerFormApi } from "@/hooks/dashboard/players";

import { BaseForm, FormTabs } from "../base";
import PlayerProfileSection from "./PlayerProfileSection";
import PlayerMarketValuesSection from "./PlayerMarketValuesSection";
import PlayerNationalTeamCareersSection from "./PlayerNationalTeamCareersSection";
import PlayerClubTeamCareersSection from "./PlayerClubTeamCareersSection";

interface Props {
  form: PlayerFormApi;
  formId: string;
  isDirty?: boolean;
  disableGuard?: boolean;
}

const PlayerForm = ({
  form,
  formId,
  isDirty = false,
  disableGuard = false,
}: Props) => {
  const tabs = [
    {
      value: "profile",
      label: "Profile",
      content: <PlayerProfileSection form={form} />,
    },
    {
      value: "market-values",
      label: "Market Values",
      content: <PlayerMarketValuesSection form={form} />,
    },
    {
      value: "club-team-careers",
      label: "Club Team Careers",
      content: <PlayerClubTeamCareersSection form={form} />,
    },
    {
      value: "national-team-careers",
      label: "National Team Careers",
      content: <PlayerNationalTeamCareersSection form={form} />,
    },
  ] as const;

  return (
    <BaseForm
      id={formId}
      isDirty={isDirty}
      disableGuard={disableGuard}
      onSubmit={form.handleSubmit}
    >
      <FormTabs tabs={tabs} />
    </BaseForm>
  );
};

export default PlayerForm;
