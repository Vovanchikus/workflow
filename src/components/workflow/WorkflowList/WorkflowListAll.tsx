"use client";

import styles from "./workflowListToday.module.scss";
import headerStyles from "@/components/layout/Header/header.module.scss";
import { Button } from "@/components/ui/Button/Button";
import { CalendarBold, Clock, Trash } from "@/components/icons";
import useTasks from "@/hooks/useTasks";
import { useEffect, useMemo, useState } from "react";

type Unified = {
  id: string;
  title: string;
  time?: string | null;
  recurrenceType?: string | null;
  url?: string | undefined;
  monthDays?: number[] | undefined;
  weekDays?: number[] | undefined;
};

function groupBy<T>(arr: T[], keyFn: (t: T) => string) {
  const m = new Map<string, T[]>();
  for (const it of arr) {
    const k = keyFn(it);
    const list = m.get(k) || [];
    list.push(it);
    m.set(k, list);
  }
  return m;
}

function timeKey(t?: string | null) {
  if (!t) return "_no_time";
  return t;
}

export function WorkflowListAll() {
  const { tasks, replaceAll } = useTasks();

  useEffect(() => {
    // placeholder
  }, []);

  const all: Unified[] = useMemo(() => {
    return (tasks || []).map((t) => ({
      id: `t-${t.id}`,
      title: t.title,
      time: t.time ?? null,
      recurrenceType: t.recurrence?.type ?? null,
      monthDays: (t.recurrence as any)?.monthDays ?? undefined,
      weekDays: (t.recurrence as any)?.weekDays ?? undefined,
      url: t.url,
    }));
  }, [tasks]);

  const byRec = useMemo(
    () => groupBy(all, (i) => i.recurrenceType ?? "none"),
    [all],
  );

  const sectionsOrder = ["daily", "interval", "weekly", "monthly", "none"];
  const tabKeys = ["daily", "interval", "weekly", "monthly"];
  const tabLabels: Record<string, string> = {
    daily: "Щоденно",
    interval: "Через N днів",
    weekly: "Дні тижня",
    monthly: "Числа місяця",
  };
  const [activeTab, setActiveTab] = useState<string>(tabKeys[0]);

  function handleDelete(id?: string) {
    if (!id) return;
    if (!id.startsWith("t-")) return;
    const raw = id.slice(2);
    const remaining = (tasks || []).filter((t) => t.id !== raw);
    replaceAll(remaining);
  }

  function handleEdit(id?: string) {
    if (!id) return;
    alert(`Редагувати: ${id}`);
  }

  return (
    <section className={styles.section}>
      <div className={headerStyles.links}>
        {tabKeys.map((k) => {
          const count = (byRec.get(k) || []).length;
          return (
            <a
              key={k}
              onClick={() => setActiveTab(k)}
              className={`${headerStyles.link} ${activeTab === k ? styles.tabActive : ""}`}
              style={{ cursor: "pointer" }}
            >
              {tabLabels[k] ?? k}
              <span className={headerStyles.link__count}>{count}</span>
            </a>
          );
        })}
      </div>

      {sectionsOrder.map((sec) => {
        if (!tabKeys.includes(sec) || sec !== activeTab) return null;
        const items = byRec.get(sec) || [];
        if (!items.length) return null;

        const titleMap: Record<string, string> = {
          daily: "Щодня",
          interval: "Через N днів",
          weekly: "По днях тижня",
          monthly: "По числах місяця",
          none: "Без повторення / Шаблони",
        };

        if (sec === "monthly") {
          const dayMap = new Map<number | string, Unified[]>();
          for (const it of items) {
            const days =
              it.monthDays && it.monthDays.length ? it.monthDays : ["_no_day"];
            for (const d of days) {
              const key = d as number | string;
              const list = dayMap.get(key) || [];
              list.push(it);
              dayMap.set(key, list);
            }
          }

          const dayKeys = Array.from(dayMap.keys()).sort((a, b) => {
            if (a === "_no_day") return 1;
            if (b === "_no_day") return -1;
            return Number(a as number) - Number(b as number);
          });

          return (
            <div key={sec} className={styles.block}>
              {dayKeys.map((dk) => {
                const list = dayMap.get(dk) || [];
                const dayLabel =
                  dk === "_no_day" ? "(без числа)" : `Число ${dk}`;

                const byTime = groupBy(list, (it) =>
                  timeKey((it as Unified).time),
                );
                const times = Array.from(byTime.keys()).sort((a, b) => {
                  if (a === "_no_time") return 1;
                  if (b === "_no_time") return -1;
                  return a.localeCompare(b);
                });

                return (
                  <div key={String(dk)} className={styles.subBlock}>
                    <strong className={styles.subBlock__dayLabel}>
                      <CalendarBold size={20} />
                      {dayLabel}
                    </strong>
                    {times.map((tk) => {
                      const list2 = byTime.get(tk) || [];
                      const label = tk === "_no_time" ? "Без часу" : `до ${tk}`;
                      return (
                        <div key={tk} className={styles.subBlock__items}>
                          <strong>
                            <Clock size={20} />
                            {label}
                          </strong>

                          <div className={styles.subBlock__items__list}>
                            {list2.map((it) => {
                              return (
                                <div key={it.id} className={styles.item}>
                                  <div className={styles.item__left}>
                                    <div className={`${styles.item__name}`}>
                                      {it.title}
                                    </div>
                                    <div
                                      className={`${styles.item__time} ${styles.deadline}`}
                                    >
                                      {it.time ?? ""}
                                    </div>
                                  </div>
                                  <div className={styles.item__buttons}>
                                    <Button
                                      style="secondary"
                                      size="large"
                                      onClick={() => handleEdit(it.id)}
                                    >
                                      Редагувати
                                    </Button>
                                    <Button
                                      style="primary"
                                      size="large"
                                      onClick={() => handleDelete(it.id)}
                                      iconOnly={true}
                                    >
                                      <Trash size={20} />
                                    </Button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          );
        }

        if (sec === "weekly") {
          const dayMap = new Map<number | string, Unified[]>();
          for (const it of items) {
            const days =
              it.weekDays && it.weekDays.length ? it.weekDays : ["_no_day"];
            for (const d of days) {
              const key = d as number | string;
              const list = dayMap.get(key) || [];
              list.push(it);
              dayMap.set(key, list);
            }
          }

          const dayKeys = Array.from(dayMap.keys()).sort((a, b) => {
            if (a === "_no_day") return 1;
            if (b === "_no_day") return -1;
            return Number(a as number) - Number(b as number);
          });

          const weekdayNames: Record<number, string> = {
            0: "Неділя",
            1: "Понеділок",
            2: "Вівторок",
            3: "Середа",
            4: "Четвер",
            5: "Пʼятниця",
            6: "Субота",
          };

          return (
            <div key={sec} className={styles.block}>
              {dayKeys.map((dk) => {
                const list = dayMap.get(dk) || [];
                const dayLabel =
                  dk === "_no_day"
                    ? "(без дня тижня)"
                    : `${weekdayNames[Number(dk as number)] ?? dk}`;

                const byTime = groupBy(list, (it) =>
                  timeKey((it as Unified).time),
                );
                const times = Array.from(byTime.keys()).sort((a, b) => {
                  if (a === "_no_time") return 1;
                  if (b === "_no_time") return -1;
                  return a.localeCompare(b);
                });

                return (
                  <div key={String(dk)} className={styles.subBlock}>
                    <strong className={styles.subBlock__dayLabel}>
                      <CalendarBold size={20} />
                      {dayLabel}
                    </strong>
                    {times.map((tk) => {
                      const list2 = byTime.get(tk) || [];
                      const label = tk === "_no_time" ? "Без часу" : `до ${tk}`;
                      return (
                        <div key={tk} className={styles.subBlock__items}>
                          <strong>
                            <Clock size={20} />
                            {label}
                          </strong>

                          <div className={styles.subBlock__items__list}>
                            {list2.map((it) => {
                              return (
                                <div key={it.id} className={styles.item}>
                                  <div className={styles.item__left}>
                                    <div className={`${styles.item__name}`}>
                                      {it.title}
                                    </div>
                                    <div
                                      className={`${styles.item__time} ${styles.deadline}`}
                                    >
                                      {it.time ?? ""}
                                    </div>
                                  </div>
                                  <div className={styles.item__buttons}>
                                    <Button
                                      style="secondary"
                                      size="large"
                                      onClick={() => handleEdit(it.id)}
                                    >
                                      Редагувати
                                    </Button>
                                    <Button
                                      style="primary"
                                      size="large"
                                      onClick={() => handleDelete(it.id)}
                                      iconOnly={true}
                                    >
                                      <Trash size={20} />
                                    </Button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          );
        }

        const byTime = groupBy(items, (it) => timeKey((it as Unified).time));
        const times = Array.from(byTime.keys()).sort((a, b) => {
          if (a === "_no_time") return 1;
          if (b === "_no_time") return -1;
          return a.localeCompare(b);
        });

        return (
          <div key={sec} className={styles.block}>
            {times.map((tk) => {
              const list = byTime.get(tk) || [];
              const label = tk === "_no_time" ? "Без часу" : `до ${tk}`;
              return (
                <div key={tk} className={styles.subBlock}>
                  <strong>
                    <Clock size={20} />
                    {label}
                  </strong>
                  <div className={styles.subBlock__items}>
                    {list.map((it) => {
                      return (
                        <div key={it.id} className={styles.item}>
                          <div className={styles.item__left}>
                            <div className={`${styles.item__name}`}>
                              {it.title}
                            </div>
                            <div
                              className={`${styles.item__time} ${styles.deadline}`}
                            >
                              {it.time ?? ""}
                            </div>
                          </div>
                          <div className={styles.item__buttons}>
                            <Button
                              style="secondary"
                              size="large"
                              onClick={() => handleEdit(it.id)}
                            >
                              Редагувати
                            </Button>
                            <Button
                              style="primary"
                              size="large"
                              onClick={() => handleDelete(it.id)}
                              iconOnly={true}
                            >
                              <Trash size={20} />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </section>
  );
}

export default WorkflowListAll;
