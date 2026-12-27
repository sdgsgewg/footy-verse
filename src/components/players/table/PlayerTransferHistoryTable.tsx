"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatLocaleDate } from "@/lib/utils/date";
import { DataColumn } from "@/types/table";
import { PlayerTransferListItem } from "@/types/player-transfer";
import { getTransferTypeLabel } from "@/lib/transfers/labels";
import { TransferType } from "@/enums/TransferType";
import { DataTable } from "@/components/shared/tables/DataTable";
import { ClubImageLabel } from "@/components/shared/tables/cells";
import { IMAGES } from "@/constants/images";
import { useDashboardTranslations } from "@/hooks/translations";

interface Props {
  playerTransfers: PlayerTransferListItem[];
  loading?: boolean;
}

const PlayerTransferHistoryTable = ({ playerTransfers, loading }: Props) => {
  const t = useTranslations();
  const { tTableColumns } = useDashboardTranslations("playerTransfer");

  const locale = useLocale();

  const columns: DataColumn<PlayerTransferListItem>[] = [
    {
      key: "season",
      label: tTableColumns("season"),
      render: (transfer) => transfer.season,
    },

    {
      key: "transferDate",
      label: tTableColumns("date"),
      render: (transfer) => formatLocaleDate(transfer.transferDate, locale),
    },

    {
      key: "fromClubTeam",
      label: tTableColumns("left"),

      render: (transfer) =>
        transfer.fromClubTeam ? (
          <ClubImageLabel
            imageUrl={transfer.fromClubTeam.imageUrl}
            label={transfer.fromClubTeam.name}
          />
        ) : (
          <ClubImageLabel
            imageUrl={IMAGES.COMMON.DEFAULT_CLUB}
            label={"Free Agent"}
          />
        ),
    },

    {
      key: "toClubTeam",
      label: tTableColumns("join"),

      render: (transfer) =>
        transfer.toClubTeam ? (
          <ClubImageLabel
            imageUrl={transfer.toClubTeam.imageUrl}
            label={transfer.toClubTeam.name}
          />
        ) : (
          <ClubImageLabel
            imageUrl={IMAGES.COMMON.DEFAULT_CLUB}
            label={
              transfer.transferType === TransferType.RELEASED
                ? "Free Agent"
                : transfer.transferType === TransferType.RETIRED
                  ? "Retired"
                  : "Unknown"
            }
          />
        ),
    },

    {
      key: "transferFee",
      label: tTableColumns("fee"),
      render: (transfer) => transfer.transferFee,
    },

    {
      key: "transferType",
      label: tTableColumns("type"),
      render: (transfer) =>
        getTransferTypeLabel(transfer.transferType as TransferType, t),
    },
  ];

  return (
    <DataTable data={playerTransfers} columns={columns} loading={loading} />
  );
};

export default PlayerTransferHistoryTable;
