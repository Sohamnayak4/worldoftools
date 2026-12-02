// The last few tools a visitor opened, kept in this browser only. Only
// tool names are saved, never files or anything typed.

const KEY = "recent-tools";
const CHANGED = "recent-tools-changed";
export const MAX_RECENT = 5;

export function getRecentSnapshot(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function parseRecent(raw: string): string[] {
  try {
    const value: unknown = JSON.parse(raw || "[]");
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string").slice(0, MAX_RECENT)
      : [];
  } catch {
    return [];
  }
}

function save(list: string[]): void {
  try {
    if (list.length === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(CHANGED));
  } catch {
    // Storage can be blocked. The list is a convenience, so skip it.
  }
}

export function addRecent(slug: string): void {
  const list = parseRecent(getRecentSnapshot());
  if (list[0] === slug) return;
  save([slug, ...list.filter((item) => item !== slug)].slice(0, MAX_RECENT));
}

export function clearRecent(): void {
  save([]);
}

export function subscribeRecent(callback: () => void): () => void {
  window.addEventListener(CHANGED, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGED, callback);
    window.removeEventListener("storage", callback);
  };
}
