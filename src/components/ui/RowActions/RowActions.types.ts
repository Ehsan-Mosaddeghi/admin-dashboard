import type { ReactNode } from "react";

interface RowAction {
  label: string;
  onClick: () => void;
}

export interface RowActionsProps {
  icon: ReactNode;
  actions: RowAction[];
}
