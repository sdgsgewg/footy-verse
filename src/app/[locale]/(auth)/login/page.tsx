"use client";

import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ROUTES } from "@/constants/routes";
import { AuthCard, LoginForm } from "@/components/forms/auth";
import { canAccessDashboard } from "@/lib/auth/roles";
import { useAuth } from "@/providers/auth-provider";

export default function LoginPage() {
  const t = useTranslations("auth");
  const searchParams = useSearchParams();
  const locale = useLocale();

  const { profile } = useAuth();

  const defaultNextRoute = canAccessDashboard(profile)
    ? ROUTES.DASHBOARD.BASE
    : ROUTES.HOME;

  const next = searchParams.get("next") ?? `/${locale}/${defaultNextRoute}`;
  const callbackError = searchParams.get("error");

  return (
    <AuthCard
      title={t("welcomeBack")}
      description={t("loginDescription")}
      footer={{
        prompt: t("dontHaveAccount"),
        href: `/register?next=${encodeURIComponent(next)}`,
        label: t("register"),
      }}
    >
      <LoginForm next={next} callbackError={callbackError} />
    </AuthCard>
  );
}
