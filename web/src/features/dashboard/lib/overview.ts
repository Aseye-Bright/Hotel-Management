// hm:dash-v1
import { fmtDayLong, fmtMonthYear, fmtWeekday, parseDay } from "@/features/shared/lib/format";
import type { MoneyStats, OverviewResponse } from "../types";

export type ChartPoint = { key: string; label: string; axis: string; revenue: number; occupancy: number };
export type TypeRow = { type: string; label: string; revenue: number; nights: number };

export type OverviewView = {
  revenue: number;
  revenueChange?: number;
  occupancy: number;
  occupancyChange?: number;
  nightsSold: number;
  adr: number;
  adrChange?: number;
  revPar: number;
  bookings: number;
  bookingsChange?: number;
  online: number;
  staff: number;
  cancelled: number;
  series: ChartPoint[];
  types: TypeRow[];
  money: MoneyStats;
};

const TYPE_LABEL: Record<string, string> = { SINGLE: "Single", DOUBLE: "Double", SUITE: "Suite" };

const change = (cur: number, prev: number) => (prev > 0 ? ((cur - prev) / prev) * 100 : undefined);

/** The backend may send occupancy as 0-1 or 0-100; if nothing is above 1, treat it as a fraction. One place to fix if that is wrong. */
function occupancyScale(o: OverviewResponse) {
  const vals = [o.current?.occupancyRate, o.previous?.occupancyRate, ...(o.series ?? []).map((s) => s.occupancyRate)].filter(
    (v): v is number => typeof v === "number",
  );
  const max = Math.max(0, ...vals);
  return max > 0 && max <= 1 ? 100 : 1;
}

export function toOverviewView(o: OverviewResponse): OverviewView {
  const k = occupancyScale(o);
  const cur = o.current ?? {};
  const prev = o.previous ?? {};
  const month = o.granularity === "MONTH";
  const rows = o.series ?? [];

  const occ = (cur.occupancyRate ?? 0) * k;
  const prevOcc = (prev.occupancyRate ?? 0) * k;
  const created = o.bookings?.created ?? 0;

  return {
    revenue: cur.roomRevenue ?? 0,
    revenueChange: o.revenueChangePercent,
    occupancy: occ,
    occupancyChange: prev.occupancyRate !== undefined ? occ - prevOcc : undefined,
    nightsSold: cur.occupiedNights ?? 0,
    adr: cur.averageDailyRate ?? 0,
    adrChange: change(cur.averageDailyRate ?? 0, prev.averageDailyRate ?? 0),
    revPar: cur.revPar ?? 0,
    bookings: created,
    bookingsChange: change(created, o.bookings?.previousCreated ?? 0),
    online: o.bookings?.online ?? 0,
    staff: o.bookings?.staff ?? 0,
    cancelled: o.bookings?.cancelled ?? 0,
    series: rows.map((p, i) => ({
      key: p.periodStart ?? String(i),
      label: month ? fmtMonthYear(p.periodStart) : fmtDayLong(p.periodStart),
      axis: month ? fmtMonthYear(p.periodStart).split(" ")[0] : rows.length <= 7 ? fmtWeekday(p.periodStart) : String(parseDay(p.periodStart).getDate()),
      revenue: p.roomRevenue ?? 0,
      occupancy: (p.occupancyRate ?? 0) * k,
    })),
    types: (o.byRoomType ?? []).map((t) => ({
      type: t.type ?? "",
      label: TYPE_LABEL[t.type ?? ""] ?? t.type ?? "Other",
      revenue: t.roomRevenue ?? 0,
      nights: t.occupiedNights ?? 0,
    })),
    money: o.money ?? {},
  };
}
