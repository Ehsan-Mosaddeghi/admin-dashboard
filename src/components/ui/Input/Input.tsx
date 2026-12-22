import clsx from "clsx";
import styles from "./Input.module.scss";

import type { InputProps } from "@/components/ui/Input/Input.types";

function Input({ label, placeholder, error, ...rest }: InputProps) {
  return (
    <div className={clsx(styles["input-box"], rest.className)}>
      <label htmlFor={rest.id} className={styles.label}>
        {label}
      </label>
      <input
        {...rest}
        name={rest.id}
        placeholder={placeholder}
        className={clsx(styles.input)}
        aria-invalid={!!error}
        aria-describedby={error ? `${rest.id}-error` : undefined}
      />
      {error && (
        <p id={`${rest.id}-error`} className={styles.input__error}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
