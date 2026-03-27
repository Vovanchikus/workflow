"use client";

import styles from "./workflowListToday.module.scss";
import { Button } from "@/components/ui/Button/Button";
import { Clock } from "@/components/icons";
import useTasks from "@/hooks/useTasks";
import { TaskItem } from "@/types/task";
import { isTaskDueOn } from "@/lib/occurrence";
import { isVisited, markVisited, getVisitedIds } from "@/lib/visited";
import { isDone, markDone, getDoneIds } from "@/lib/done";
import { useEffect, useState } from "react";

export function WorkflowListToday() {
  const { tasks, toggleDone } = useTasks();

  const userTasks: TaskItem[] = tasks ?? [];
  const today = new Date();
  const dueUserTasks = userTasks.filter((t: TaskItem) => isTaskDueOn(t, today));

  const [visitedIds, setVisitedIds] = useState<string[]>([]);
  const [doneIds, setDoneIds] = useState<string[]>([]);

  useEffect(() => {
    setVisitedIds(getVisitedIds());
    setDoneIds(getDoneIds());
  }, []);

  function handleGo(url?: string | undefined, id?: string) {
    if (!url) return;
    if (id) {
      markVisited(id);
      setVisitedIds(getVisitedIds());
    }
    window.open(url, "_blank");
  }

  function getRemaining(time?: string | null) {
    if (!time) return { label: "", urgent: false };
    const parts = time.split(":");
    if (parts.length < 2) return { label: time, urgent: false };
    const hh = parseInt(parts[0], 10);
    const mm = parseInt(parts[1], 10);
    const now = new Date();
    const target = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hh,
      mm,
    );
    let diff = Math.ceil((target.getTime() - now.getTime()) / 60000); // minutes
    if (diff < 0) diff = 0;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    let label = "";
    if (hours > 0) {
      label = `Залишилось ${hours} год ${minutes} хв`;
    } else {
      label = `Залишилось ${minutes} хв`;
    }
    return { label, urgent: diff <= 60 };
  }

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (!e.key) return;
      setVisitedIds(getVisitedIds());
      setDoneIds(getDoneIds());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleDone(id?: string) {
    if (!id) return;
    // user task
    if (id.startsWith("t-")) {
      const raw = id.slice(2);
      toggleDone(raw);
      try {
        window.dispatchEvent(new Event("wf:tasks:changed"));
      } catch (e) {
        /* ignore */
      }
      return;
    }

    // static workflow item
    const cur = isDone(id);
    if (cur) return; // once done stays done
    markDone(id);
    setDoneIds(getDoneIds());
    try {
      window.dispatchEvent(new Event("wf:done:changed"));
    } catch (e) {
      /* ignore */
    }
  }

  // render grouped by time
  return (
    <section className={styles.section}>
      <div className={styles.items}>
        {/* Показываем только задачи из localStorage (пользовательские), сгруппированные по времени */}
        {(() => {
          const byTime = new Map<string, TaskItem[]>();
          for (const it of dueUserTasks) {
            const key = it.time ?? "_no_time";
            const list = byTime.get(key) || [];
            list.push(it);
            byTime.set(key, list);
          }

          const times = Array.from(byTime.keys()).sort((a, b) => {
            if (a === "_no_time") return 1;
            if (b === "_no_time") return -1;
            return a.localeCompare(b);
          });

          const active: string[] = [];
          const finished: string[] = [];
          for (const tk of times) {
            const list = byTime.get(tk) || [];
            const allDone = list.length > 0 && list.every((it) => it.done);
            if (allDone) finished.push(tk);
            else active.push(tk);
          }

          const ordered = [...active, ...finished];

          return ordered.map((tk) => {
            const list = byTime.get(tk) || [];
            const label = tk === "_no_time" ? "Без часу" : `до ${tk}`;
            return (
              <div key={tk} className={styles.subBlock}>
                <strong>
                  <Clock size={20} />
                  {label}
                </strong>
                <div className={styles.subBlock__items}>
                  {list.map((item) => {
                    const id = `t-${item.id}`;
                    const visited = visitedIds.includes(id) || isVisited(id);
                    return (
                      <div className={styles.item} key={id}>
                        <div className={styles.item__left}>
                          <div
                            className={`${styles.item__name} ${item.done ? "is-done" : ""}`}
                          >
                            {item.title}
                          </div>
                          {item.done ? (
                            <div className={`${styles.item__time} is-success`}>
                              Виконано
                            </div>
                          ) : (
                            (() => {
                              const rem = getRemaining(item.time ?? null);
                              return (
                                <div
                                  className={`${styles.item__time} ${rem.urgent ? styles.deadline : ""}`}
                                >
                                  {rem.label || (item.time ?? "")}
                                </div>
                              );
                            })()
                          )}
                        </div>
                        <div className={styles.item__buttons}>
                          {!item.done ? (
                            <>
                              <Button
                                style="primary"
                                size="large"
                                isActive={!item.url || visited}
                                onClick={() => handleDone(id)}
                              >
                                Виконав
                              </Button>
                              {item.url ? (
                                <Button
                                  style="secondary"
                                  size="large"
                                  onClick={() => handleGo(item.url, id)}
                                >
                                  Перейти
                                </Button>
                              ) : null}
                            </>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          });
        })()}
      </div>
    </section>
  );
}
