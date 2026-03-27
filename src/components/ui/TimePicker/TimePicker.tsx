"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./TimePicker.module.scss";

type Props = {
  value?: string; // HH:mm
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function parseTime(v?: string) {
  if (!v) return null;
  const m = v.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const hh = Math.max(0, Math.min(23, Number(m[1])));
  const mm = Math.max(0, Math.min(59, Number(m[2])));
  return { hh, mm };
}

function format(h: number, m: number) {
  return `${pad(h)}:${pad(m)}`;
}

export function TimePicker({
  value,
  onChange,
  placeholder = "08:00",
  disabled = false,
}: Props) {
  // initial default: 08:00 when uncontrolled
  const initial = value !== undefined ? value : placeholder || "08:00";
  const parsedInitial = parseTime(initial);

  const [internal, setInternal] = useState<string>(initial || "08:00");
  // keep hh/mm empty for editing unless there's an explicit initial value
  const [hhStr, setHhStr] = useState<string>(() =>
    parsedInitial ? pad(parsedInitial.hh) : "",
  );
  const [mmStr, setMmStr] = useState<string>(() =>
    parsedInitial ? pad(parsedInitial.mm) : "",
  );
  const hhRef = useRef<HTMLInputElement | null>(null);
  const mmRef = useRef<HTMLInputElement | null>(null);

  // keep in sync when controlled
  useEffect(() => {
    if (value !== undefined) {
      const v = value || "08:00";
      setInternal(v);
      const p = parseTime(v);
      setHhStr(p ? pad(p.hh) : "");
      setMmStr(p ? pad(p.mm) : "");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  // notify changes
  useEffect(() => {
    if (onChange) onChange(internal || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [internal]);

  function setFromParts(h: string, m: string) {
    const hh = h === "" ? "00" : pad(Math.max(0, Math.min(23, Number(h))));
    let mm = m === "" ? "00" : pad(Math.max(0, Math.min(59, Number(m))));
    setInternal(`${hh}:${mm}`);
  }

  // handlers with non-intrusive editing: do not pad while typing; only normalize on blur or when two digits entered
  function onHChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const h = raw.slice(0, 2);
    setHhStr(h);
  }

  function onMChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const m = raw.slice(0, 2);
    setMmStr(m);
  }

  // support paste of full time
  function onPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const text = e.clipboardData.getData("text");
    const p = parseTime(text);
    if (p) {
      e.preventDefault();
      const hh = pad(p.hh);
      const mm = pad(p.mm);
      setHhStr(hh);
      setMmStr(mm);
      setInternal(format(p.hh, p.mm));
    }
  }

  const parsed = parseTime(internal);
  const hhPlaceholder = parsed ? pad(parsed.hh) : "08";
  const mmPlaceholder = parsed ? pad(parsed.mm) : "00";
  const hhVal = hhStr !== "" ? hhStr : hhPlaceholder;
  const mmVal = mmStr !== "" ? mmStr : mmPlaceholder;

  return (
    <div className={styles.wrap}>
      <div className={styles.placeholder}>{placeholder}</div>

      <div className={styles.inputBox} role="group" aria-label="Time picker">
        <input
          ref={hhRef}
          inputMode="numeric"
          pattern="[0-9]*"
          className={styles.segmentInput}
          value={hhVal}
          onChange={onHChange}
          onPaste={onPaste}
          onBlur={() => {
            // normalize on blur
            const n = Math.max(0, Math.min(23, Number(hhStr || 0)));
            const hh = pad(n);
            setHhStr(hh);
            setFromParts(hh, mmStr || "00");
          }}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Hours"
          disabled={disabled}
        />
        <span className={styles.segmentSep}>:</span>
        <input
          ref={mmRef}
          inputMode="numeric"
          pattern="[0-9]*"
          className={styles.segmentInput}
          value={mmVal}
          onChange={onMChange}
          onPaste={onPaste}
          onBlur={() => {
            const n = Math.max(0, Math.min(59, Number(mmStr || 0)));
            const mm = pad(n);
            setMmStr(mm);
            setFromParts(hhStr || "00", mm);
          }}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Minutes"
          disabled={disabled}
        />
      </div>
    </div>
  );
}

export default TimePicker;
