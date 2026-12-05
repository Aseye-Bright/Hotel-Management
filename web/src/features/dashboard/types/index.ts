// hm:dash-v1
import type { components } from "@/features/shared/api/schema";

type S = components["schemas"];

export type TodayResponse = S["TodayResponse"];
export type OverviewResponse = S["OverviewResponse"];
export type CalendarResponse = S["CalendarResponse"];
export type RoomBoard = S["RoomBoard"];
export type StayItem = S["StayItem"];
export type AttentionCounts = S["AttentionCounts"];
export type MoneyStats = S["MoneyStats"];

export type Result<T> = { ok: true; data: T } | { ok: false; status: number; message: string };
