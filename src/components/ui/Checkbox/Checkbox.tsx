"use client";

import React from "react";
import styles from "./Checkbox.module.scss";

type Props = {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
};

export const Checkbox = ({
  id,
  checked,
  onChange,
  label,
  disabled = false,
  className = "",
}: Props) => {
  return (
    <label
      className={`${styles.root} ${className}`}
      htmlFor={id}
      data-disabled={disabled ? "true" : "false"}
      data-checked={checked ? "true" : "false"}
    >
      <input
        id={id}
        type="checkbox"
        className={styles.native}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
      <span className={styles.box} aria-hidden>
        {checked && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};

export default Checkbox;
