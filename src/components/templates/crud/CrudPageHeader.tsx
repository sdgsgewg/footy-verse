"use client";

import { ArrowLeft, Database, Save } from "lucide-react";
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

  showSubmitButton?: boolean;
  formId?: string;
  loading?: boolean;
  disabled?: boolean;
}

export function CrudPageHeader({
  title,
  showBackButton = false,
  onBack,
  backHref,
  showSubmitButton = false,
  formId,
  loading,
  disabled,
}: Props) {
  const router = useRouter();

  const { tCommonActions, tCommonStates } = useCommonTranslations();

  const hasBackButton = showBackButton || !!onBack || !!backHref;

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    router.back();
  };

  const buttonText = loading ? tCommonStates("saving") : tCommonActions("save");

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
            type={backHref ? undefined : "button"}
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
      rightAction={
        showSubmitButton && (
          <Button
            variant="default"
            type="submit"
            form={formId}
            size="lg"
            disabled={disabled}
            className="flex-1"
          >
            <Save className="w-4 h-4" />
            {buttonText}
          </Button>
        )
      }
    />
  );
}
