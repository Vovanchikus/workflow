import { TaskItem, STORAGE_KEY } from "@/types/task";

function readRaw(): TaskItem[] {
  try {
    const raw =
      typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("storage read", e);
    return [];
  }
}

function writeRaw(items: TaskItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error("storage write", e);
  }
}

export function getTasks(): TaskItem[] {
  if (typeof window === "undefined") return [];
  return readRaw();
}

export function saveTasks(tasks: TaskItem[]) {
  if (typeof window === "undefined") return;
  writeRaw(tasks);
}

export function addTask(t: TaskItem) {
  if (typeof window === "undefined") return;
  const cur = readRaw();
  cur.push(t);
  writeRaw(cur);
}

export function clearTasks() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}
