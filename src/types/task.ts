export type Recurrence =
  | { type: "daily" }
  | { type: "interval"; intervalDays: number }
  | { type: "weekly"; weekDays: number[] }
  | { type: "monthly"; monthDays: number[] };

export type TaskItem = {
  id: string;
  title: string;
  url?: string;
  time?: string; // HH:MM
  recurrence?: Recurrence;
  done?: boolean;
  createdAt: string;
};

export const STORAGE_KEY = "wf:tasks";

export default TaskItem;
