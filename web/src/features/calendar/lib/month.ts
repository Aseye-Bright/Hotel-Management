import type { CalendarDay, Cell } from "../types";

const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

/** Reads ?month=yyyy-MM. Anything else is ignored, so the page falls back to the current month. */
export function parseMonth(raw?: string | string[]): string | undefined {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v && MONTH_RE.test(v) ? v : undefined;
}

export function shiftMonth(month: string, by: number): string {
  const y = Number(month.slice(0, 4));
  const m = Number(month.slice(5, 7));
  const d = new Date(Date.UTC(y, m - 1 + by, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(month: string): string {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
}

export function dayLabel(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** The grid starts on Monday. Leading nulls are the empty cells before the 1st. */
export function buildCells(month: string, days: CalendarDay[]): (Cell | null)[] {
  const y = Number(month.slice(0, 4));
  const m = Number(month.slice(5, 7));
  const total = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const byDate = new Map(days.map((d) => [d.date ?? "", d] as const));

  const cells: (Cell | null)[] = Array.from({ length: lead }, () => null);
  for (let n = 1; n <= total; n++) {
    const date = `${month}-${String(n).padStart(2, "0")}`;
    const d = byDate.get(date);
    cells.push({ date, day: n, arrivals: d?.arrivals ?? 0, departures: d?.departures ?? 0, occupied: d?.occupiedRooms ?? 0 });
  }
  return cells;
}