const VISITED_KEY = "wf:visited";

function read(): Record<string, boolean> {
  try {
    const raw =
      typeof window !== "undefined" ? localStorage.getItem(VISITED_KEY) : null;
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error("visited read", e);
    return {};
  }
}

function write(obj: Record<string, boolean>) {
  try {
    localStorage.setItem(VISITED_KEY, JSON.stringify(obj));
  } catch (e) {
    console.error("visited write", e);
  }
}

export function isVisited(id: string) {
  if (typeof window === "undefined") return false;
  const map = read();
  return !!map[id];
}

export function markVisited(id: string) {
  if (typeof window === "undefined") return;
  const map = read();
  map[id] = true;
  write(map);
}

export function getVisitedIds(): string[] {
  if (typeof window === "undefined") return [];
  return Object.keys(read()).filter((k) => !!read()[k]);
}

export default { isVisited, markVisited, getVisitedIds };
