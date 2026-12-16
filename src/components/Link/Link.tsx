import { NavLink, type NavLinkProps } from "react-router";
import type { ReactNode } from "react";

import styles from "./Link.module.scss";
import clsx from "clsx";

interface LinkProps extends Omit<NavLinkProps, "children" | "className"> {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "default" | "ghost";
}

function Link({
  children,
  className,
  variant = "default",
  ...rest
}: LinkProps) {
  return (
    <NavLink
      {...rest}
      className={({ isActive }) =>
        clsx(
          styles.link,
          styles[`link--${variant}`],
          isActive && styles["link--active"],
          className,
        )
      }
    >
      {children}
    </NavLink>
  );
}

export default Link;
