"use client";

import styles from "./Button.module.scss";

interface ButtonProps {
  style: "primary" | "secondary";
  size: "small" | "medium" | "large";
  children?: React.ReactNode;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  iconOnly?: boolean;
  isActive?: boolean;
  className?: string;
  onClick?: () => void;
}

function Button({
  style,
  size,
  children,
  startIcon: StartIcon,
  endIcon: EndIcon,
  iconOnly = false,
  isActive = true,
  className = "",
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${styles.btn} ${styles[style]} ${styles[size]} ${className}`}
      onClick={onClick}
      disabled={!isActive}
      {...props}
    >
      {StartIcon && <span className={styles.startIcon}>{StartIcon}</span>}
      {iconOnly && <span className={styles.iconOnly}>{children}</span>}
      {!iconOnly && <span className={styles.btnText}>{children}</span>}
      {EndIcon && <span className={styles.endIcon}>{EndIcon}</span>}
    </button>
  );
}

export { Button };
