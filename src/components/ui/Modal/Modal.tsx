"use client";

import React from "react";
import styles from "./modal.module.scss";
import { CloseCircle } from "@/components/icons";

type Props = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  title?: string;
};

export function Modal({ open, onClose, children, title }: Props) {
  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.title}>{title}</div>
          <button
            onClick={onClose}
            aria-label="Close"
            className={styles.closeBtn}
          >
            <CloseCircle size={24} />
          </button>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
