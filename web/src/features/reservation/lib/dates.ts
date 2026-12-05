import { HOTEL_TZ } from "./constants";

const pad = (n: number) => String(n).padStart(2, "0");

/** A Date as yyyy-MM-dd in the device's own calendar. */
export const toDay = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayLocal = () => toDay(new Date());

export function addDays(day: string, n: number) {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + n);
  return toDay(d);
}

const stamp = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: HOTEL_TZ });
export const fmtDateTime = (s?: string) => (s ? stamp.format(new Date(s)) : "");