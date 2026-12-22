"use client";

import { useTranslations } from "next-intl";
import { ROUTES } from "@/constants/routes";
import TabsNavigation from "@/components/navigations/TabsNavigation";

export default function PositionPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tPosition = useTranslations("dashboard.positions");
  const tPositionCategory = useTranslations("dashboard.positionCategories");

  return (
    <div className="space-y-6">
      <TabsNavigation
        items={[
          {
            value: "positions",
            label: tPosition("navLabel"),
            href: ROUTES.DASHBOARD.CONTENT.POSITIONS.BASE,
          },
          {
            value: "categories",
            label: tPositionCategory("navLabel"),
            href: ROUTES.DASHBOARD.CONTENT.POSITIONS.CATEGORIES.BASE,
            isActive: (pathname) =>
              pathname.startsWith(
                ROUTES.DASHBOARD.CONTENT.POSITIONS.CATEGORIES.BASE,
              ),
          },
        ]}
      />

      <main className="space-y-6">{children}</main>
    </div>
  );
}
