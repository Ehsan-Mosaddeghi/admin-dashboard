import type { ReactNode } from "react";
import type { NavLinkProps } from "react-router";

export interface LinkProps extends Omit<
  NavLinkProps,
  "children" | "className"
> {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "default" | "ghost";
}
