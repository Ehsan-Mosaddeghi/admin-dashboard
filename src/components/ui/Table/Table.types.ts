import type { ReactNode } from "react";

export type Column<T> = {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
};

export type TableProps<T> = {
  data?: T[] | null;
  isPending?: boolean;
  columns: Column<T>[];
  emptyText?: string;
};
