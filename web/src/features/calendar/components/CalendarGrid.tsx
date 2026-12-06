import Link from "next/link";
import Card from "@/features/shared/components/ui/Card";
import { RES_PATH } from "@/features/reservation/lib/constants";
import { toQuery } from "@/features/reservation/lib/filters";
import { dayLabel } from "../lib/month";
import type { Cell } from "../types";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CalendarGrid({ cells, rooms, today }: { cells: (Cell | null)[]; rooms: number; today: string }) {
  return (
    <Card label="Booking calendar" className="!p-3 sm:!p-5">
      <div aria-hidden="true" className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[11.5px] font-medium text-muted-foreground sm:gap-1.5 sm:text-[12.5px]">
        {WEEKDAYS.map((d) => (
          <span key={d}>
            <span className="sm:hidden">{d[0]}</span>
            <span className="hidden sm:inline">{d}</span>
          </span>
        ))}
      </div>

      <ol className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {cells.map((c, i) => {
          if (!c) return <li key={`gap-${i}`} aria-hidden="true" />;
          const pct = rooms > 0 ? Math.min(100, Math.round((c.occupied / rooms) * 100)) : 0;
          const isToday = c.date === today;
          // Days with nothing on them stay plain, so nobody lands on an empty list.
          const busy = c.arrivals + c.departures + c.occupied > 0;
          const label = `${dayLabel(c.date)}: ${c.arrivals} arrivals, ${c.departures} departures, ${c.occupied} of ${rooms} rooms occupied`;
          const cls = `flex h-full min-h-[68px] flex-col gap-1 rounded-xl p-1.5 sm:min-h-[92px] sm:p-2.5 ${isToday ? "bg-[var(--fy-soft)] ring-2 ring-[var(--fy-600)]" : "bg-muted"}`;
          const body = (
            <>
              <span className="text-[12px] font-semibold sm:text-[13.5px]">{c.day}</span>
              <span aria-hidden="true" className="flex flex-wrap gap-x-1.5 text-[11px] font-semibold sm:text-[12.5px]">
                {c.arrivals > 0 ? <span className="text-[var(--fy-text)]">+{c.arrivals}</span> : null}
                {c.departures > 0 ? <span className="text-[var(--fy-amber)]">-{c.departures}</span> : null}
              </span>
              <span aria-hidden="true" className="mt-auto grid gap-1">
                <span className="hidden text-[11px] text-muted-foreground sm:block">
                  {c.occupied}/{rooms}
                </span>
                <span className="block h-1.5 overflow-hidden rounded-full bg-border">
                  <span className="block h-full rounded-full bg-[var(--fy-mark)]" style={{ width: `${pct}%` }} />
                </span>
              </span>
            </>
          );
          return (
            <li key={c.date}>
              {busy ? (
                <Link
                  href={`${RES_PATH}${toQuery({ from: c.date, to: c.date })}`}
                  aria-label={`${label}. View reservations`}
                  className={`${cls} fy-focus transition-colors ${isToday ? "" : "hover:bg-[var(--fy-soft)]"}`}
                >
                  {body}
                </Link>
              ) : (
                <div className={cls}>
                  <span className="sr-only">{label}</span>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted-foreground">
        <span>
          <b className="font-semibold text-[var(--fy-text)]">+3</b> arrivals
        </span>
        <span>
          <b className="font-semibold text-[var(--fy-amber)]">-2</b> departures
        </span>
        <span>The bar shows how many rooms are occupied.</span>
        <span>Click a day to see its reservations.</span>
      </p>
    </Card>
  );
}