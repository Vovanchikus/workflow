"use client";

import { useState } from "react";
import { TaskItem, Recurrence } from "@/types/task";
import TimePicker from "@/components/ui/TimePicker/TimePicker";
import { Input } from "@/components/ui/Input/Input";
import { Select } from "@/components/ui/Select/Select";
import { Button } from "@/components/ui/Button/Button";
import Checkbox from "@/components/ui/Checkbox/Checkbox";
import Plus from "@/components/icons/Plus";
import styles from "./addTaskForm.module.scss";

type Props = {
  onCreate: (t: TaskItem) => void;
};

function timeStringToDate(t?: string | null): Date | undefined {
  if (!t) return undefined;
  const parts = (t || "").split(":");
  const hh = parseInt(parts[0] || "0", 10) || 0;
  const mm = parseInt(parts[1] || "0", 10) || 0;
  const d = new Date();
  d.setHours(hh, mm, 0, 0);
  return d;
}

function formatDateToHHMM(d: Date) {
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function AddTaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [time, setTime] = useState("");
  const [recType, setRecType] = useState<"none" | Recurrence["type"]>("none");
  const [interval, setInterval] = useState<number>(1);
  const [weekDays, setWeekDays] = useState<number[]>([]);
  const [monthDaysStr, setMonthDaysStr] = useState<string>("1");
  const [weekModalOpen, setWeekModalOpen] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [timeError, setTimeError] = useState<string | null>(null);
  const [recError, setRecError] = useState<string | null>(null);
  const [intervalError, setIntervalError] = useState<string | null>(null);
  const [weekDaysError, setWeekDaysError] = useState<string | null>(null);
  const [monthDaysError, setMonthDaysError] = useState<string | null>(null);

  function buildRecurrence(): Recurrence | undefined {
    if (recType === "none") return undefined as any;
    if (recType === "daily") return { type: "daily" };
    if (recType === "interval")
      return { type: "interval", intervalDays: Math.max(1, interval) };
    if (recType === "weekly") {
      return { type: "weekly", weekDays };
    }
    if (recType === "monthly") {
      const arr = monthDaysStr
        .split(/[,\s]+/)
        .map((s) => Number(s))
        .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 31);
      return { type: "monthly", monthDays: arr };
    }
    return undefined as any;
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // validation
    let ok = true;
    setTitleError(null);
    setTimeError(null);
    setRecError(null);
    setIntervalError(null);
    setWeekDaysError(null);
    setMonthDaysError(null);

    if (!title.trim()) {
      setTitleError("Обов'язкове поле");
      ok = false;
    }
    if (!time.trim()) {
      setTimeError("Обов'язкове поле");
      ok = false;
    }
    if (recType === "none") {
      setRecError("Оберіть тип повторення");
      ok = false;
    }
    if (recType === "interval") {
      if (!interval || interval < 1) {
        setIntervalError("Введіть число ≥ 1");
        ok = false;
      }
    }
    if (recType === "weekly") {
      if (!weekDays || weekDays.length === 0) {
        setWeekDaysError("Обов'язкове: позначте дні тижня");
        ok = false;
      }
    }
    if (recType === "monthly") {
      const arr = monthDaysStr
        .split(/[,\s]+/)
        .map((s) => Number(s))
        .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 31);
      if (!arr.length) {
        setMonthDaysError("Введіть принаймні одне число місяця");
        ok = false;
      }
    }

    if (!ok) return;

    const t: TaskItem = {
      id: String(Date.now()),
      title: title || "Новая задача",
      url: url || undefined,
      time: time || undefined,
      recurrence: buildRecurrence() as any,
      createdAt: new Date().toISOString(),
    };
    onCreate(t);
    setTitle("");
    setUrl("");
    setTime("");
    setRecType("none");
  };

  return (
    <form onSubmit={submit} className={styles.form}>
      <Input
        label="Заголовок"
        value={title}
        onChange={setTitle}
        error={titleError ?? undefined}
      />
      <Input label="Посилання (Необов'язково)" value={url} onChange={setUrl} />
      <div>
        <TimePicker
          placeholder="До якої години треба виконати"
          value={time}
          onChange={(v) => setTime(v)}
        />
        {timeError && <div className={styles.error}>{timeError}</div>}
      </div>
      <Select
        items={[
          { id: "daily", label: "Кожен день" },
          { id: "interval", label: "Через N днів" },
          { id: "weekly", label: "По днях тижня" },
          { id: "monthly", label: "Щомісяця (число)" },
        ]}
        placeholder="Обрати періодичність"
        value={recType}
        onChange={(v) => setRecType(v as any)}
        position="top"
      />
      {recError && <div className={styles.error}>{recError}</div>}
      {recType === "interval" && (
        <div>
          <Input
            type="number"
            value={String(interval)}
            onChange={(v) => setInterval(Number(v) || 1)}
            error={intervalError ?? undefined}
          />
        </div>
      )}
      {recType === "weekly" && (
        <div className={styles.weekDays}>
          <div className={styles.weekModalGrid}>
            {[
              [0, "Нд"],
              [1, "Пн"],
              [2, "Вт"],
              [3, "Ср"],
              [4, "Чт"],
              [5, "Пт"],
              [6, "Сб"],
            ].map(([d, label]) => {
              const checked = weekDays.includes(d as number);
              return (
                <div key={d} className={styles.weekModalItem}>
                  <Checkbox
                    checked={checked}
                    onChange={(v) => {
                      if (v)
                        setWeekDays((s) =>
                          Array.from(new Set([...s, d as number])),
                        );
                      else setWeekDays((s) => s.filter((x) => x !== d));
                    }}
                    label={label}
                  />
                </div>
              );
            })}
          </div>

          {/* Removed selected summary message as requested */}

          {weekDaysError && <div className={styles.error}>{weekDaysError}</div>}
        </div>
      )}
      {recType === "monthly" && (
        <div>
          <Input
            placeholder="1,15,28"
            value={monthDaysStr}
            onChange={setMonthDaysStr}
            error={monthDaysError ?? undefined}
          />
          <div className={styles.note}>Введите через запятую: 1,15,28</div>
        </div>
      )}
      <div className={styles.submitWrap}>
        <Button style="primary" size="large" startIcon={<Plus size={16} />}>
          Створити
        </Button>
      </div>
    </form>
  );
}

export default AddTaskForm;
