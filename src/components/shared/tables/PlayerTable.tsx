"use client";

import {
  createPlayerColumns,
  PlayerColumnKey,
} from "@/components/dashboard/players/columns/player-columns";
import { DataTable } from "@/components/shared/tables/DataTable";
import { usePlayerActions } from "@/hooks/dashboard/players";
import { useDashboardTranslations } from "@/hooks/translations";
import { PlayerListItem } from "@/types/player";

interface Props {
  players: PlayerListItem[];
  visibleColumns?: PlayerColumnKey[];
  returnTo?: string;
}

const PlayerTable = ({ players, visibleColumns, returnTo }: Props) => {
  const { tTableColumns } = useDashboardTranslations("player");

  const { handleView, handleEdit, handleDelete } = usePlayerActions({
    returnTo,
  });

  const columns = createPlayerColumns(
    {
      player: tTableColumns("player"),
      dob: tTableColumns("dob"),
      club: tTableColumns("club"),
      nationality: tTableColumns("nationality"),
      marketValue: tTableColumns("marketValue"),
    },
    visibleColumns,
  );

  return (
    <DataTable
      data={players}
      columns={columns}
      showActions
      onView={handleView}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
};

export default PlayerTable;
