import { ReactNode } from "react";
import { SortOrder } from "./sort";

export type DataRow = {
  id: string;
};

export interface DataColumn<T> {
  key: keyof T | `${string}.${string}`;
  label: string;

  sortable?: boolean;

  sortKey?: string;

  render?: (item: T) => ReactNode;

  className?: string;
  headerClassName?: string;
}

export interface DataTableProps<TData extends DataRow> {
  loading?: boolean;

  data: TData[];

  columns: DataColumn<TData>[];

  showActions?: boolean;

  onView?: (item: TData) => void;
  onEdit?: (item: TData) => void;
  onDelete?: (item: TData) => void;

  emptyMessage?: string;

  sortBy?: string;
  sortOrder?: SortOrder;

  onSort?: (column: string) => void;

  className?: string;
}

export type ActionRowProps<TData extends DataRow> = {
  item: TData;

  onView?: (item: TData) => void;
  onEdit?: (item: TData) => void;
  onDelete?: (item: TData) => void;
};
