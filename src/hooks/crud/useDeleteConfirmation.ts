"use client";

import { useState } from "react";

interface UseDeleteConfirmationOptions<TItem> {
  onDelete: (item: TItem) => Promise<unknown>;
  getDescription: (item: TItem) => string;
}

export function useDeleteConfirmation<TItem>({
  onDelete,
  getDescription,
}: UseDeleteConfirmationOptions<TItem>) {
  const [selectedItem, setSelectedItem] = useState<TItem | null>(null);
  const [loading, setLoading] = useState(false);

  const open = selectedItem !== null;

  // Dipanggil ketika user menekan tombol delete.
  // Tidak langsung menjalankan mutation.
  const requestDelete = (item: TItem) => {
    if (loading) return;

    setSelectedItem(item);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && !loading) {
      setSelectedItem(null);
    }
  };

  const handleConfirm = async () => {
    if (!selectedItem || loading) return;

    setLoading(true);

    try {
      await onDelete(selectedItem);
      setSelectedItem(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    selectedItem,
    open,
    loading,
    description: selectedItem ? getDescription(selectedItem) : "",
    requestDelete,
    handleOpenChange,
    handleConfirm,
  };
}
