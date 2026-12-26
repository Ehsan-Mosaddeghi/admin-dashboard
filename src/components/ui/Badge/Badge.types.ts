import type { ReactNode } from "react";

export interface BadgeProps {
  children: ReactNode;
  variant?:
    | "primary"
    | "warning"
    | "destructive"
    | "success"
    | "neutral"
    | "info";
  size?: "sm" | "md" | "lg" | "xl";
}
