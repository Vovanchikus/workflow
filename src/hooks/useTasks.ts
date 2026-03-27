"use client";

import { useEffect, useState } from "react";
import { TaskItem } from "@/types/task";
import { getTasks, addTask as storageAdd, saveTasks } from "@/lib/storage";

export function useTasks() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);

  useEffect(() => {
    // initial load
    setTasks(getTasks());

    // handler to sync when tasks change in other components/tabs
    const handler = () => setTasks(getTasks());
    const storageHandler = (e: StorageEvent) => {
      if (e.key === undefined || e.key === null) {
        // ignore
        return;
      }
      if (e.key === undefined) return;
      // any change to localStorage might affect tasks; refresh
      if (e.key === "wf:tasks") setTasks(getTasks());
    };

    window.addEventListener("wf:tasks:changed", handler as EventListener);
    window.addEventListener("storage", storageHandler);

    return () => {
      window.removeEventListener("wf:tasks:changed", handler as EventListener);
      window.removeEventListener("storage", storageHandler);
    };
  }, []);

  const add = (t: TaskItem) => {
    storageAdd(t);
    setTasks((s) => [...s, t]);
    try {
      window.dispatchEvent(new Event("wf:tasks:changed"));
    } catch (e) {
      /* ignore */
    }
  };

  const toggleDone = (id: string) => {
    const cur = getTasks();
    const updated = cur.map((t) => {
      if (t.id !== id) return t;
      return { ...t, done: true };
    });
    saveTasks(updated);
    setTasks(updated);
    try {
      window.dispatchEvent(new Event("wf:tasks:changed"));
    } catch (e) {
      /* ignore */
    }
  };

  const replaceAll = (items: TaskItem[]) => {
    saveTasks(items);
    setTasks(items);
    try {
      window.dispatchEvent(new Event("wf:tasks:changed"));
    } catch (e) {
      /* ignore */
    }
  };

  return { tasks, add, replaceAll, toggleDone };
}

export default useTasks;
