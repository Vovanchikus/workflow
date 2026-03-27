const DONE_KEY = "wf:done";

function read(): Record<string, boolean> {
  try {
    const raw =
      typeof window !== "undefined" ? localStorage.getItem(DONE_KEY) : null;
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error("done read", e);
    return {};
  }
}

function write(obj: Record<string, boolean>) {
  try {
    localStorage.setItem(DONE_KEY, JSON.stringify(obj));
  } catch (e) {
    console.error("done write", e);
  }
}

export function isDone(id: string) {
  if (typeof window === "undefined") return false;
  const map = read();
  return !!map[id];
}

export function markDone(id: string) {
  if (typeof window === "undefined") return;
  const map = read();
  map[id] = true;
  write(map);
}

export function unmarkDone(id: string) {
  if (typeof window === "undefined") return;
  const map = read();
  delete map[id];
  write(map);
}

export function getDoneIds(): string[] {
  if (typeof window === "undefined") return [];
  return Object.keys(read()).filter((k) => !!read()[k]);
}

export default { isDone, markDone, unmarkDone, getDoneIds };
