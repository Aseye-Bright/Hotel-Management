import Link from "next/link";
import { Search } from "lucide-react";
import { ROOM_TYPES, TYPE_LABEL } from "@/features/room/lib/constants";
import { MAX_GUESTS, ROOMS_PATH } from "../lib/constants";
import { toQuery, todayIso } from "../lib/filters";
import type { PublicFilters } from "../types";

type Variant = "bar" | "wide" | "stack";

const input = "fy-focus h-12 w-full rounded-xl border-[1.5px] border-border bg-muted px-3 text-[14.5px] text-foreground";
const label = "mb-1.5 block px-1 text-[12.5px] font-medium text-muted-foreground";

const GRID: Record<Variant, string> = {
  bar: "grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]",
  wide: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
  stack: "grid gap-3",
};
const ACTIONS: Record<Variant, string> = {
  bar: "flex items-end",
  wide: "flex items-end gap-2 sm:col-span-2",
  stack: "flex gap-2",
};

/** A plain GET form: it works without JavaScript and every search is a shareable URL. */
export default function StaySearch({
  values,
  action = ROOMS_PATH,
  variant = "bar",
  cta = "Search rooms",
  issue,
  clearHref,
}: {
  values: Partial<PublicFilters>;
  action?: string;
  variant?: Variant;
  cta?: string;
  issue?: string;
  clearHref?: string;
}) {
  const today = todayIso();
  const wrap = variant === "stack" ? "" : "rounded-[22px] bg-card p-3 text-card-foreground shadow-[var(--fy-shadow)] sm:p-4";

  return (
    <form key={toQuery(values)} method="get" action={action} className={wrap}>
      <div className={GRID[variant]}>
        <div>
          <label htmlFor="ss-in" className={label}>
            Check-in
          </label>
          <input id="ss-in" name="checkInDate" type="date" min={today} defaultValue={values.checkInDate ?? ""} className={input} />
        </div>
        <div>
          <label htmlFor="ss-out" className={label}>
            Check-out
          </label>
          <input id="ss-out" name="checkOutDate" type="date" min={values.checkInDate ?? today} defaultValue={values.checkOutDate ?? ""} className={input} />
        </div>
        <div>
          <label htmlFor="ss-guests" className={label}>
            Guests
          </label>
          <select id="ss-guests" name="guests" defaultValue={String(values.guests ?? "")} className={input}>
            <option value="">Any</option>
            {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        {variant === "wide" ? (
          <>
            <div>
              <label htmlFor="ss-type" className={label}>
                Room type
              </label>
              <select id="ss-type" name="type" defaultValue={values.type ?? ""} className={input}>
                <option value="">Any type</option>
                {ROOM_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {TYPE_LABEL[t]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ss-min" className={label}>
                Min price per night
              </label>
              <input id="ss-min" name="minPrice" type="number" min={0} step={1} inputMode="numeric" placeholder="Any" defaultValue={values.minPrice ?? ""} className={input} />
            </div>
            <div>
              <label htmlFor="ss-max" className={label}>
                Max price per night
              </label>
              <input id="ss-max" name="maxPrice" type="number" min={0} step={1} inputMode="numeric" placeholder="Any" defaultValue={values.maxPrice ?? ""} className={input} />
            </div>
          </>
        ) : null}

        <div className={ACTIONS[variant]}>
          <button type="submit" className="fy-primary fy-focus inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-[background-color] duration-200">
            <Search className="h-4 w-4" aria-hidden="true" />
            {cta}
          </button>
          {clearHref ? (
            <Link href={clearHref} className="fy-ghost fy-focus inline-flex h-12 items-center justify-center rounded-full px-5 text-[15px] font-medium transition-colors">
              Clear
            </Link>
          ) : null}
        </div>
      </div>
      {issue ? (
        <p role="alert" className="mt-3 px-1 text-[13px] text-[var(--fy-rose)]">
          {issue}
        </p>
      ) : null}
    </form>
  );
}