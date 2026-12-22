"use client";

import { ENTITY_CONFIG } from "@/config/entities";
import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import { isDashboardPath } from "@/lib/utils/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface PageNotFoundProps {
  message?: string;
  className?: string;
}

const PageNotFound = ({ message, className }: PageNotFoundProps) => {
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const t = useTranslations("common.pages.notFound");

  const defaultMessage = message ?? t("defaultMessage");

  return (
    <div
      className={`relative flex ${isDashboard ? "min-h-[calc(93vh-4rem)]" : ""} h-full flex-col items-center justify-center overflow-hidden text-center text-foreground ${
        className
      }`}
    >
      {/* Content */}
      <div className="relative z-10 flex max-w-xl flex-col items-center gap-6">
        <div className="relative">
          <span className="select-none text-[120px] font-black leading-none tracking-tighter text-foreground/10 sm:text-[180px]">
            404
          </span>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5 shadow-2xl backdrop-blur-sm sm:h-40 sm:w-40">
              <Image
                src={IMAGES.COMMON.NOT_FOUND}
                alt={t("imageAlt")}
                width={200}
                height={200}
                className="h-full w-full object-contain p-3"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {t("badge")}
          </span>

          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h1>

          <p className="mx-auto max-w-md text-sm leading-relaxed text-foreground/60 sm:text-base">
            {defaultMessage || t("description")}
          </p>
        </div>

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href={isDashboard ? ROUTES.DASHBOARD.BASE : ROUTES.HOME}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-background transition-all duration-200 hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/20"
          >
            <span>{t("backToHome")}</span>
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href={
              isDashboard
                ? ENTITY_CONFIG["player"]["dashboardRoute"]
                : ENTITY_CONFIG["player"]["publicRoute"]
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-foreground/10 bg-foreground/5 px-6 py-3 text-sm font-semibold text-foreground/80 transition-all duration-200 hover:border-foreground/20 hover:bg-foreground/10 hover:text-foreground"
          >
            <span>{t("explorePlayers")}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;
