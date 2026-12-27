"use client";

import Pagination from "@/components/shared/pagination/Pagination";
import CrudPaginationWrapper from "./CrudPaginationWrapper";

import { CRUD_PAGE_LIMIT_OPTIONS } from "@/constants/crud";
import { CrudPaginationProps } from "@/types/crud";

import { SelectField } from "@/components/shared/fields";
import { useCommonTranslations } from "@/hooks/translations";

export default function CrudPagination({
  page,
  limit,
  totalPages,
  totalItems,
  onPageChange,
  onLimitChange,
}: CrudPaginationProps) {
  const { tCommonPagination } = useCommonTranslations();

  const startItem = totalItems === 0 ? 0 : (page - 1) * limit + 1;

  const endItem = Math.min(page * limit, totalItems);

  return (
    <CrudPaginationWrapper>
      {/* Left */}
      <div className="flex items-center justify-between gap-4 md:justify-start">
        <p className="whitespace-nowrap text-sm text-muted-foreground">
          {tCommonPagination("showing", {
            from: startItem,
            to: endItem,
            total: totalItems,
          })}
        </p>

        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-sm text-muted-foreground">
            {tCommonPagination("rowsPerPage")}
          </span>

          <SelectField
            name="limit"
            value={String(limit)}
            onValueChange={(value) => onLimitChange(Number(value))}
            options={CRUD_PAGE_LIMIT_OPTIONS}
          />
        </div>
      </div>

      {/* Right */}
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
        className="mx-0 w-auto"
      />
    </CrudPaginationWrapper>
  );
}
