"use client";

import styles from "./Input.module.scss";

interface InputProps {
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

function Input({
  value,
  placeholder = "",
  label,
  type = "text",
  onChange,
  error,
  required = false,
  className,
}: InputProps) {
  return (
    <div className={styles.formFloating}>
      <input
        className={`${className ? className : ""} ${styles.input} ${error ? styles.inputError : ""}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        required={required}
        aria-invalid={!!error}
        pattern={type === "email" ? ".+@.+\\..+" : undefined}
      />
      {label && <label className={styles.label}>{label}</label>}
      {error && (
        <div className={`${styles.fieldMessage} ${styles.fieldMessageError}`}>
          {error}
        </div>
      )}
    </div>
  );
}

export { Input };
