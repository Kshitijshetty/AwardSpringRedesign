// Tracks answered form fields in sessionStorage so progress persists across step navigations.

export const TOTAL_FIELDS = 13;

// Pre-filled fields count from the start
const INITIAL_ANSWERED = ["s1-fullname", "s1-studentid"];

export const INITIAL_PERCENT = Math.round(
  (INITIAL_ANSWERED.length / TOTAL_FIELDS) * 100
);

function getAnsweredKeys(): string[] {
  if (typeof window === "undefined") return INITIAL_ANSWERED;
  try {
    const stored = sessionStorage.getItem("as-answered-keys");
    if (stored) return JSON.parse(stored);
    sessionStorage.setItem(
      "as-answered-keys",
      JSON.stringify(INITIAL_ANSWERED)
    );
    return INITIAL_ANSWERED;
  } catch {
    return INITIAL_ANSWERED;
  }
}

export function getProgressPercent(): number {
  const keys = getAnsweredKeys();
  return Math.min(100, Math.round((keys.length / TOTAL_FIELDS) * 100));
}

export function recordFieldAnswer(fieldKey: string): number {
  if (typeof window === "undefined") return INITIAL_PERCENT;
  try {
    const keys = new Set(getAnsweredKeys());
    keys.add(fieldKey);
    const arr = [...keys];
    sessionStorage.setItem("as-answered-keys", JSON.stringify(arr));
    return Math.min(100, Math.round((arr.length / TOTAL_FIELDS) * 100));
  } catch {
    return getProgressPercent();
  }
}
