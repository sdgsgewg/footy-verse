"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import ConfirmationDialog from "./ConfirmationDialog";


interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  description: string;
  onConfirm: () => Promise<void>;
  loading: boolean;
}

export default function DeleteConfirmationDialog({
  open,
  onOpenChange,
  description,
  onConfirm,
  loading,
}: Props) {
  const t = useTranslations("common");

  return (
    <ConfirmationDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("crud.delete.title")}
      description={description}
      confirmLabel={t("crud.delete.confirm")}
      cancelLabel={t("crud.delete.cancel")}
      loadingLabel={t("crud.delete.loading")}
      onConfirm={onConfirm}
      loading={loading}
      confirmVariant="destructive"
      confirmIcon={<Trash2 />}
    />
  );
}
