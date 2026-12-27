"use client";

import { ArrowLeft, Database } from "lucide-react";
import { useRouter } from "next/navigation";

import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";
import { useCommonTranslations } from "@/hooks/translations";

interface Props {
  title: string;
  showBackButton?: boolean;
  onBack?: () => void;
  backHref?: string;
}

export function CrudPageHeader({
  title,
  showBackButton = false,
  onBack,
  backHref,
}: Props) {
  const router = useRouter();

  const { tCommonActions } = useCommonTranslations();

  const hasBackButton = showBackButton || !!onBack || !!backHref;

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    router.back();
  };

  return (
    <PageHeader
      title={title}
      icon={
        !hasBackButton ? (
          <Database className="w-6 h-6 text-primary" />
        ) : undefined
      }
      leftAction={
        hasBackButton ? (
          <Button
            className="flex items-center gap-1"
            asChild={!!backHref}
            onClick={backHref ? undefined : handleBack}
          >
            {backHref ? (
              <Link href={backHref}>
                <ArrowLeft className="w-4 h-4" />
                <span>{tCommonActions("back")}</span>
              </Link>
            ) : (
              <>
                <ArrowLeft className="w-4 h-4" />
                <span>{tCommonActions("back")}</span>
              </>
            )}
          </Button>
        ) : undefined
      }
    />
  );
}
