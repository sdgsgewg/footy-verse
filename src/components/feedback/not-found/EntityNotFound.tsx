"use client";

import { useTranslations } from "next-intl";
import { Entity } from "@/config/entities";
import PageNotFound from "./PageNotFound";
import { usePathname } from "next/navigation";
import { isDashboardPath } from "@/lib/utils/navigation";

interface Props {
  entity: Entity;
}

export default function EntityNotFound({ entity }: Props) {
  const pathname = usePathname();
  const isDashboard = isDashboardPath(pathname);

  const tCommon = useTranslations("common.states");
  const tEntities = useTranslations("entities");

  return (
    <PageNotFound
      message={tCommon("notFoundEntity", {
        entity: tEntities(entity),
      })}
      className={isDashboard ? "" : "min-h-screen"}
    />
  );
}
