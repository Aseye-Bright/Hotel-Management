import type { components } from "@/features/shared/api/schema";

export type Calendar = components["schemas"]["CalendarResponse"];
export type CalendarDay = components["schemas"]["CalendarDay"];

/** One day of the month grid. Days with nothing booked still get a cell (all zeros). */
export type Cell = { date: string; day: number; arrivals: number; departures: number; occupied: number };

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };