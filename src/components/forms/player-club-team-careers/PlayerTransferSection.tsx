"use client";

import { useTranslations } from "next-intl";
import FormSection from "../base/FormSection";
import { TransferType } from "@/enums/TransferType";
import ComboboxField from "../fields/ComboboxField";
import { Option } from "@/types/option";
import SelectField from "../fields/SelectField";
import NumberField from "../fields/NumberField";
import { getTransferTypeOptions } from "@/lib/transfers/options";
import DateField from "../fields/DateField";
import { useClubTeamOptions } from "@/hooks/club-teams";
import { PlayerClubTeamCareerForm } from "@/hooks/dashboard/player-club-team-careers";
import { ArrowRight } from "lucide-react";
import { parseDateString } from "@/lib/utils/date";

interface Props {
  form: PlayerClubTeamCareerForm;
}

const PlayerTransferSection = ({ form }: Props) => {
  const t = useTranslations();
  const tForm = useTranslations(
    "dashboard.playerClubTeamCareers.form.transfer",
  );
  const tLabels = useTranslations(
    "dashboard.playerClubTeamCareers.form.labels.transfer",
  );
  const tPlaceholders = useTranslations(
    "dashboard.playerClubTeamCareers.form.placeholders.transfer",
  );

  const transferTypeOptions: Option[] = getTransferTypeOptions(t);

  const { clubTeamOptions, loading: isClubTeamOptionsLoading } =
    useClubTeamOptions();

  const fromClubTeamOptions = [...clubTeamOptions].filter(
    (option) => option.value !== form.state.values.transfer.to_club_team_id,
  );

  const toClubTeamOptions = [...clubTeamOptions].filter(
    (option) => option.value !== form.state.values.transfer.from_club_team_id,
  );

  const transferTypesWithZeroFee = [TransferType.FREE];

  const transferTypesWithNoFee = [
    TransferType.YOUTH_PROMOTION,
    TransferType.LOAN_RETURN,
    TransferType.RELEASED,
    TransferType.RETIRED,
  ];

  const getAutofillTransferFee = (value: TransferType) => {
    return transferTypesWithZeroFee.includes(value) ? 0 : null;
  };

  return (
    <FormSection title={tForm("title")}>
      <>
        <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3">
          {/* From Club */}
          <form.Field name="transfer.from_club_team_id">
            {(field) => (
              <ComboboxField
                field={field}
                entityKey="club"
                label={tLabels("fromClub")}
                options={fromClubTeamOptions}
                placeholder={tPlaceholders("fromClub")}
                loading={isClubTeamOptionsLoading}
              />
            )}
          </form.Field>

          {/* Arrow */}
          <div className="flex h-13 items-end">
            <ArrowRight className="size-5 text-muted-foreground" />
          </div>

          {/* To Club */}
          <form.Field name="transfer.to_club_team_id">
            {(field) => (
              <ComboboxField
                field={field}
                entityKey="club"
                label={tLabels("toClub")}
                options={toClubTeamOptions}
                placeholder={tPlaceholders("toClub")}
                loading={isClubTeamOptionsLoading}
              />
            )}
          </form.Field>
        </div>

        {/* Transfer Type */}
        <form.Field
          name="transfer.transfer_type"
          listeners={{
            onChange: ({ value }) => {
              form.setFieldValue(
                `transfer.transfer_fee`,
                getAutofillTransferFee(value as TransferType),
              );
            },
          }}
        >
          {(field) => (
            <SelectField
              field={field}
              label={tLabels("transferType")}
              placeholder={tPlaceholders("transferType")}
              options={transferTypeOptions}
              required
            />
          )}
        </form.Field>

        {/* Transfer Fee */}
        <form.Field name="transfer.transfer_fee">
          {(field) => (
            <NumberField
              field={field}
              label={tLabels("transferFee")}
              placeholder={tPlaceholders("transferFee")}
              disabled={
                transferTypesWithZeroFee.includes(
                  form.state.values.transfer.transfer_type as TransferType,
                ) ||
                transferTypesWithNoFee.includes(
                  form.state.values.transfer.transfer_type as TransferType,
                )
              }
            />
          )}
        </form.Field>

        {/* Transfer Date */}
        <form.Field name="transfer.transfer_date">
          {(transferDatefield) => (
            <form.Subscribe selector={(state) => state.values}>
              {() => {
                const joinedAt = form.getFieldValue(`career.joined_at`);
                const leftAt = form.getFieldValue(`career.left_at`);

                const joinedAtParsed = parseDateString(joinedAt);
                const leftAtParsed = parseDateString(leftAt) ?? undefined;

                const minTransferDate = joinedAtParsed;
                const maxTransferDate = leftAtParsed ?? new Date(2100, 11, 31);

                return (
                  <DateField
                    field={transferDatefield}
                    label={tLabels("transferDate")}
                    placeholder={tPlaceholders("transferDate") || ""}
                    startMonth={minTransferDate}
                    endMonth={maxTransferDate}
                    minDate={minTransferDate}
                    maxDate={maxTransferDate}
                    required
                  />
                );
              }}
            </form.Subscribe>
          )}
        </form.Field>
      </>
    </FormSection>
  );
};

export default PlayerTransferSection;
