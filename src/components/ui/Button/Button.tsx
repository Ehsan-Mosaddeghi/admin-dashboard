import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

import styles from "./Button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "outline"
    | "destructive"
    | "link"
    | "icon";
  size?: "sm" | "md" | "lg" | "xl";
}

function Button({ children, variant = "primary", size, ...rest }: ButtonProps) {
  return (
    <button
      className={clsx(
        styles.button,
        styles[`button--${variant}`],
        styles[`button--${size}`],
        rest.className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;
