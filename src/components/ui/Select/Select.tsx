"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Select.module.scss";
import { AngleDownSmall } from "@/components/icons";

interface Item {
  id: string;
  label: string;
}

interface SelectProps {
  items: Item[];
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  position?: "bottom" | "top";
}

export const Select = ({
  items,
  value,
  onChange,
  placeholder = "Выберите",
  position = "bottom",
}: SelectProps) => {
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLDivElement>(null);

  // 🔴 Закрытие при клике вне
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🔥 Центрирование выбранного элемента
  useEffect(() => {
    if (open && selectedRef.current && listRef.current) {
      const container = listRef.current;
      const selected = selectedRef.current;

      const offset =
        selected.offsetTop -
        container.clientHeight / 2 +
        selected.clientHeight / 2;

      container.scrollTop = offset;
    }
  }, [open]);

  const selectedItem = items.find((i) => i.id === value);

  return (
    <div className={styles.select} ref={rootRef}>
      <div className={styles.trigger} onClick={() => setOpen((prev) => !prev)}>
        <span className={styles.value}>
          {selectedItem ? selectedItem.label : placeholder}
        </span>

        <span className={`${styles.icon} ${open ? styles.iconOpen : ""}`}>
          <AngleDownSmall />
        </span>
      </div>

      <div
        ref={listRef}
        className={`${styles.menu} dropdownContent ${open ? styles.open : styles.closed} ${position === "top" ? styles.top : styles.bottom}`}
      >
        {items.map((item) => {
          const isSelected = item.id === value;

          return (
            <div
              key={item.id}
              ref={isSelected ? selectedRef : null}
              className={`${styles.item} ${isSelected ? styles.selected : ""}`}
              onClick={() => {
                onChange(item.id);
                setOpen(false);
              }}
            >
              {item.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};
