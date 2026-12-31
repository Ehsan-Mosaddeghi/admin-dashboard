import { forwardRef, type SelectHTMLAttributes } from "react";

export type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
};

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, options, placeholder = "Select an option", error, id, ...props },
    ref,
  ) => {
    return (
      <div className="select">
        <label htmlFor={id}>{label}</label>
        <select id={id} ref={ref} aria-invalid={!!error} {...props}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="select__error">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";

export default Select;
