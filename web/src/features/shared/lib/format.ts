// hm:dash-v1
import { CURRENCY } from "@/features/shared/constants/currency";

const money = new Intl.NumberFormat("en-GH", { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 });
const dayShort = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const dayLong = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });
const dayFull = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric" });
const weekday = new Intl.DateTimeFormat("en-GB", { weekday: "short" });

/** "2026-12-05" -> a Date at local noon, so the day never shifts with the time zone. */
export const parseDay = (s?: string) => new Date(`${s ?? ""}T12:00:00`);

export const formatMoney = (n = 0) => money.format(n);
export const formatPercent = (n = 0, digits = 1) => `${n.toFixed(digits)}%`;

export const fmtDay = (s?: string) => (s ? dayShort.format(parseDay(s)) : "");
export const fmtDayLong = (s?: string) => (s ? dayLong.format(parseDay(s)) : "");
export const fmtDayFull = (s?: string) => (s ? dayFull.format(parseDay(s)) : "");
export const fmtMonthYear = (s?: string) => (s ? monthYear.format(parseDay(s)) : "");
export const fmtWeekday = (s?: string) => (s ? weekday.format(parseDay(s)) : "");
