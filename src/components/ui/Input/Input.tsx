import styles from "./Input.module.scss";

import type { InputProps } from "@/components/ui/Input/Input.types";

function Input({ label, placeholder, ...rest }: InputProps) {
  return (
    <div className={styles["input-box"]}>
      <label htmlFor={rest.id} className={styles.label}>
        {label}
      </label>
      <input
        {...rest}
        name={rest.id}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
}

export default Input;
