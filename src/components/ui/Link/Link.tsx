import { NavLink } from "react-router";
import clsx from "clsx";

import styles from "./Link.module.scss";

import type { LinkProps } from "./Link.types";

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
