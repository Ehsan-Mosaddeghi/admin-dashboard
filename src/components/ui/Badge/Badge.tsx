import type { BadgeProps } from "@/components/ui/Badge/Badge.types";
import styles from "./Badge.module.scss";
import clsx from "clsx";

function Badge({ children, variant = "primary", size = "md" }: BadgeProps) {
  return (
    <span
      className={clsx(
        styles.badge,
        styles[`badge--${variant}`],
        styles[`badge--${size}`],
      )}
    >
      {children}
    </span>
  );
}

export default Badge;
