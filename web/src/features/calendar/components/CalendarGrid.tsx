import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { RES_PATH } from "@/features/reservation/lib/constants";
import { toQuery } from "@/features/reservation/lib/filters";
import { dayLabel } from "../lib/month";
import type { Cell } from "../types";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const arrow = "fy-focus grid h-10 w-10 place-items-center rounded-full bg-muted transition-colors hover:bg-[var(--fy-soft)]";

/**
 * Below `sm` (phones) this follows the template's mobile calendar: month title with round arrows,
 * uppercase weekday letters, a number circle per day (today filled) and small dots.
 * From `sm` up the original look is kept as it was.
 */
export default function CalendarGrid({
  cells,
  rooms,
  today,
  monthTitle,
  prevHref,
  nextHref,
}: {
  cells: (Cell | null)[];
  rooms: number;
  today: string;
  monthTitle?: string;
  prevHref?: string;
  nextHref?: string;
}) {
  return (
    <Card label="Booking calendar" className="!p-3 sm:!p-5">
      {monthTitle && prevHref && nextHref ? (
        <div className="mb-3 flex items-center justify-between gap-3 sm:hidden">
          <h2 aria-live="polite" className="text-[22px] font-semibold tracking-[-0.03em]">
            {monthTitle}
          </h2>
          <div className="flex gap-2">
            <Link href={prevHref} aria-label="Previous month" className={arrow}>
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link href={nextHref} aria-label="Next month" className={arrow}>
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : null}

      <div aria-hidden="true" className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[var(--fy-faint)] sm:gap-1.5 sm:text-[12.5px] sm:font-medium sm:normal-case sm:tracking-normal sm:text-muted-foreground">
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
          const cls = `flex h-full min-h-[60px] min-w-0 flex-col items-center gap-[3px] rounded-xl p-1 sm:min-h-[92px] sm:items-stretch sm:gap-1 sm:p-2.5 ${isToday ? "bg-muted sm:bg-[var(--fy-soft)] sm:ring-2 sm:ring-[var(--fy-600)]" : "bg-muted"}`;
          const body = (
            <>
              {/* Phones: number circle, today filled. */}
              <span aria-hidden="true" className="sm:hidden">
                <span className={`grid h-7 w-7 place-items-center rounded-full text-[13px] font-semibold ${isToday ? "bg-[var(--fy-700)] text-[#f2f8f4]" : ""}`}>{c.day}</span>
              </span>
              {/* sm and up: original number. */}
              <span className="hidden text-[13.5px] font-semibold sm:block">{c.day}</span>

              {/* Phones: dots (green arrivals, amber departures). */}
              <span aria-hidden="true" className="flex min-h-[7px] gap-1 sm:hidden">
                {c.arrivals > 0 ? <span className="h-[7px] w-[7px] rounded-full bg-[var(--fy-600)]" /> : null}
                {c.departures > 0 ? <span className="h-[7px] w-[7px] rounded-full bg-[var(--fy-amber)]" /> : null}
              </span>
              {/* sm and up: original +n / -n. */}
              <span aria-hidden="true" className="hidden flex-wrap gap-x-1.5 text-[12.5px] font-semibold sm:flex">
                {c.arrivals > 0 ? <span className="text-[var(--fy-text)]">+{c.arrivals}</span> : null}
                {c.departures > 0 ? <span className="text-[var(--fy-amber)]">-{c.departures}</span> : null}
              </span>

              <span aria-hidden="true" className="mt-auto grid w-full gap-1">
                <span className="hidden text-[11px] text-muted-foreground sm:block">
                  {c.occupied}/{rooms}
                </span>
                <span className="block h-[3px] overflow-hidden rounded-full bg-border sm:h-1.5">
                  <span className="block h-full rounded-full bg-[var(--fy-mark)]" style={{ width: `${pct}%` }} />
                </span>
              </span>
            </>
          );
          return (
            <li key={c.date} className="min-w-0">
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

      {/* Phones: legend with dots. */}
      <ul className="mt-4 flex flex-wrap gap-x-[18px] gap-y-1.5 text-[13px] text-muted-foreground sm:hidden">
        <li className="inline-flex items-center gap-[7px]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--fy-600)]" />
          Arrivals
        </li>
        <li className="inline-flex items-center gap-[7px]">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[var(--fy-amber)]" />
          Departures
        </li>
        <li>The bar shows rooms occupied. Tap a day to see its reservations.</li>
      </ul>

      {/* sm and up: original legend. */}
      <p className="mt-4 hidden flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted-foreground sm:flex">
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