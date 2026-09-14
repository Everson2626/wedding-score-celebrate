// Fixed reference moment for the demo data. Keeping it constant (instead of
// Date.now()) makes the seed deterministic between server render and hydration.
export const EVENT_START = new Date("2026-09-19T23:00:00.000Z"); // 20:00 BRT

export function atMinute(minutes: number): string {
  return new Date(EVENT_START.getTime() + minutes * 60_000).toISOString();
}

export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
