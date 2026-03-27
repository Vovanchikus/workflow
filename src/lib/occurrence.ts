import { TaskItem } from "@/types/task";

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function isTaskDueOn(task: TaskItem, date: Date): boolean {
  const today = startOfDay(date);

  if (!task.recurrence) {
    // one-time: show if created today
    const created = new Date(task.createdAt);
    return startOfDay(created).getTime() === today.getTime();
  }

  const rec = task.recurrence as any;

  if (rec.type === "daily") return true;

  if (rec.type === "interval") {
    const start = startOfDay(new Date(task.createdAt));
    const diffMs = today.getTime() - start.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return days >= 0 && days % (rec.intervalDays || 1) === 0;
  }

  if (rec.type === "weekly") {
    const w = date.getDay();
    return Array.isArray(rec.weekDays) && rec.weekDays.includes(w);
  }

  if (rec.type === "monthly") {
    const day = date.getDate();
    return Array.isArray(rec.monthDays) && rec.monthDays.includes(day);
  }

  return false;
}

export default isTaskDueOn;
