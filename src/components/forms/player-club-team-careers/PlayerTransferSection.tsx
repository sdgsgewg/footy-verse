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
import { ArrowRight } from "lucide-react";
import { parseDateString } from "@/lib/utils/date";
import { withFieldGroup } from "@/lib/forms/form-hook";

type PlayerTransferGroupValues = {
  career: {
    joined_at?: string | null;
    left_at?: string | null;
  };
  transfer: {
    from_club_team_id?: string | null;
    to_club_team_id?: string | null;
    transfer_type: TransferType | "";
    transfer_fee?: number | null;
    transfer_date: string;
  };
};

const defaultValues: PlayerTransferGroupValues = {
  career: {
    joined_at: null,
    left_at: null,
  },
  transfer: {
    from_club_team_id: null,
    to_club_team_id: null,
    transfer_type: "",
    transfer_fee: null,
    transfer_date: "",
  },
};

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

const PlayerTransferSection = withFieldGroup({
  defaultValues,
  render: function Render({ group }) {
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

    return (
      <FormSection title={tForm("title")}>
        <group.Subscribe selector={(state) => state.values.transfer}>
          {(transferValues) => {
            const fromClubTeamOptions = clubTeamOptions.filter(
              (option) => option.value !== transferValues.to_club_team_id,
            );

            const toClubTeamOptions = clubTeamOptions.filter(
              (option) => option.value !== transferValues.from_club_team_id,
            );

            const transferType = transferValues.transfer_type as TransferType;
            const isFeeDisabled =
              transferTypesWithZeroFee.includes(transferType) ||
              transferTypesWithNoFee.includes(transferType);

            return (
              <>
                <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3">
                  {/* From Club */}
                  <group.Field name="transfer.from_club_team_id">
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
                  </group.Field>

                  {/* Arrow */}
                  <div className="flex h-13 items-end">
                    <ArrowRight className="size-5 text-muted-foreground" />
                  </div>

                  {/* To Club */}
                  <group.Field name="transfer.to_club_team_id">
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
                  </group.Field>
                </div>

                {/* Transfer Type */}
                <group.Field
                  name="transfer.transfer_type"
                  listeners={{
                    onChange: ({ value }) => {
                      group.setFieldValue(
                        "transfer.transfer_fee",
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
                </group.Field>

                {/* Transfer Fee */}
                <group.Field name="transfer.transfer_fee">
                  {(field) => (
                    <NumberField
                      field={field}
                      label={tLabels("transferFee")}
                      placeholder={tPlaceholders("transferFee")}
                      disabled={isFeeDisabled}
                    />
                  )}
                </group.Field>

                {/* Transfer Date */}
                <group.Field name="transfer.transfer_date">
                  {(transferDatefield) => (
                    <group.Subscribe selector={(state) => state.values}>
                      {() => {
                        const joinedAt =
                          group.getFieldValue("career.joined_at");
                        const leftAt = group.getFieldValue("career.left_at");

                        const joinedAtParsed = parseDateString(joinedAt);
                        const leftAtParsed =
                          parseDateString(leftAt) ?? undefined;

                        const minTransferDate = joinedAtParsed;
                        const maxTransferDate =
                          leftAtParsed ?? new Date(2100, 11, 31);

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
                    </group.Subscribe>
                  )}
                </group.Field>
              </>
            );
          }}
        </group.Subscribe>
      </FormSection>
    );
  },
});

export default PlayerTransferSection;
