import clsx from "clsx";

import styles from "./Button.module.scss";

import type { ButtonProps } from "./Button.types";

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
