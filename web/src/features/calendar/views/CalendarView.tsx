import Link from "next/link";
import { connection } from "next/server";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { HOTEL_TZ } from "@/features/reservation/lib/constants";
import { fetchCalendar } from "../api/queries";
import CalendarGrid from "../components/CalendarGrid";
import { CAL_PATH } from "../lib/constants";
import { buildCells, monthLabel, parseMonth, shiftMonth } from "../lib/month";

type Search = Promise<Record<string, string | string[] | undefined>>;

// Display (inline-flex / hidden) is set per link so phones and desktop can differ without clashing.
const nav = "fy-ghost fy-focus h-12 items-center justify-center rounded-full px-5 text-[15px] font-medium transition-colors";

/** Month overview for staff: arrivals, departures and occupied rooms per day. */
export default async function CalendarView({ searchParams }: { searchParams: Search }) {
  await connection();
  const sp = await searchParams;
  // "Today" is the hotel's day, not the server's.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: HOTEL_TZ }).format(new Date());
  const thisMonth = today.slice(0, 7);
  const month = parseMonth(sp.month) ?? thisMonth;

  const res = await fetchCalendar(month);
  if (!res.ok) return <LoadError message={res.message} href={CAL_PATH} back="Back to this month" />;

  const days = res.data.days ?? [];
  const rooms = res.data.rooms ?? 0;
  const arrivals = days.reduce((n, d) => n + (d.arrivals ?? 0), 0);
  const departures = days.reduce((n, d) => n + (d.departures ?? 0), 0);
  const sub = `${monthLabel(month)}. ${rooms} ${rooms === 1 ? "room" : "rooms"}, ${arrivals} ${arrivals === 1 ? "arrival" : "arrivals"} and ${departures} ${departures === 1 ? "departure" : "departures"}.`;
  const prevHref = `${CAL_PATH}?month=${shiftMonth(month, -1)}`;
  const nextHref = `${CAL_PATH}?month=${shiftMonth(month, 1)}`;

  return (
    <>
      <ViewHead id="hm-h-calendar" title="Calendar" sub={sub}>
        {/* Phones: one "Today" button, the month arrows live inside the card (see CalendarGrid). */}
        <Link href={CAL_PATH} className={`${nav} PhoneToday inline-flex gap-2 sm:hidden`}>
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
          Today
        </Link>
        {/* sm and up: unchanged from before. */}
        <Link href={prevHref} aria-label="Previous month" className={`${nav} hidden sm:inline-flex`}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
        {month !== thisMonth ? (
          <Link href={CAL_PATH} className={`${nav} hidden sm:inline-flex`}>
            This month
          </Link>
        ) : null}
        <Link href={nextHref} aria-label="Next month" className={`${nav} hidden sm:inline-flex`}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </ViewHead>
      <CalendarGrid cells={buildCells(month, days)} rooms={rooms} today={today} monthTitle={monthLabel(month)} prevHref={prevHref} nextHref={nextHref} />
    </>
  );
}