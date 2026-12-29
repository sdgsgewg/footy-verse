"use client";

import { ReactNode } from "react";

import { useDeleteConfirmation } from "@/hooks/crud/useDeleteConfirmation";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";

interface Props<TItem> {
  onDelete: (item: TItem) => Promise<unknown>;
  getDescription: (item: TItem) => string;
  children: (requestDelete: (item: TItem) => void) => ReactNode;
}

export function DeleteConfirmation<TItem>({
  onDelete,
  getDescription,
  children,
}: Props<TItem>) {
  const confirmation = useDeleteConfirmation({
    onDelete,
    getDescription,
  });

  return (
    <>
      {children(confirmation.requestDelete)}

      {confirmation.selectedItem && (
        <DeleteConfirmationDialog
          open={confirmation.open}
          onOpenChange={confirmation.handleOpenChange}
          description={confirmation.description}
          onConfirm={confirmation.handleConfirm}
          loading={confirmation.loading}
        />
      )}
    </>
  );
}
