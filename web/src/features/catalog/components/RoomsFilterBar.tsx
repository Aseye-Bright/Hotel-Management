"use client";
// hm:rooms-filterbar-v2

import { useEffect, useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { BedDouble, CalendarDays, ChevronDown, Users, Wallet, X, type LucideIcon } from "lucide-react";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import { ROOM_TYPES, TYPE_LABEL } from "@/features/room/lib/constants";
import { MAX_GUESTS, ROOMS_PATH } from "../lib/constants";
import { fmtDay, toQuery, todayIso } from "../lib/filters";
import type { PublicFilters } from "../types";

/**
 * The public rooms filter bar, styled like the staff rooms page: one card, four pills.
 * Phones: a 2x2 grid. Desktop: one row where the pills share the full width; the Clear button joins that row
 * only while a filter is active, and the pills shrink to make room for it.
 * Guests and room type use the app Dropdown and apply the moment you pick. Dates and price open a small popover
 * right under their own pill, with an Apply button. Everything lives in the URL, so every search is shareable.
 */

const pill = "fy-focus inline-flex h-11 w-full items-center gap-2 rounded-full border-0 bg-muted pl-4 pr-3 text-left text-[14.5px] text-foreground";
const field = "fy-focus h-11 w-full min-w-0 rounded-xl border-[1.5px] border-border bg-muted px-3 text-[14.5px] text-foreground";
const smallLabel = "mb-1.5 block px-1 text-[12.5px] font-medium text-muted-foreground";
const apply = "fy-primary fy-focus inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium disabled:opacity-50";
const linkBtn = "fy-focus rounded-full px-2 py-1 text-[13.5px] font-medium text-muted-foreground hover:text-foreground";

type Go = (next: Partial<PublicFilters>) => void;

function Pop({
  label,
  icon: Icon,
  text,
  set,
  align = "left",
  className = "",
  children,
}: {
  label: string;
  icon: LucideIcon;
  text: string;
  set: boolean;
  /** Which edge of the pill the panel lines up with. Use "right" for pills at the right edge of the bar. */
  align?: "left" | "right";
  className?: string;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const ring = open ? "shadow-[inset_0_0_0_1.5px_var(--fy-600)]" : set ? "shadow-[inset_0_0_0_1.5px_var(--fy-line)]" : "";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${pill} ${ring}`}>
        <Icon className="h-4 w-4 flex-none text-muted-foreground" aria-hidden="true" />
        <span className={`min-w-0 flex-1 truncate ${set ? "font-medium text-foreground" : "text-muted-foreground"}`}>{text}</span>
        <ChevronDown aria-hidden="true" className={`h-4 w-4 flex-none text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open ? (
        <div
          role="dialog"
          aria-label={label}
          className={`absolute top-full z-30 mt-2 w-[min(340px,calc(100vw_-_3rem))] rounded-[18px] bg-card p-4 text-card-foreground shadow-[var(--fy-pop)] ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {children(() => setOpen(false))}
        </div>
      ) : null}
    </div>
  );
}

function DatesPanel({ filters, go, close }: { filters: PublicFilters; go: Go; close: () => void }) {
  const [inn, setIn] = useState(filters.checkInDate ?? "");
  const [out, setOut] = useState(filters.checkOutDate ?? "");
  const today = todayIso();
  const ok = Boolean(inn && out && inn >= today && out > inn);

  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="rf-in" className={smallLabel}>
            Check-in
          </label>
          <input
            id="rf-in"
            type="date"
            min={today}
            value={inn}
            onChange={(e) => {
              setIn(e.target.value);
              if (out && out <= e.target.value) setOut("");
            }}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="rf-out" className={smallLabel}>
            Check-out
          </label>
          <input id="rf-out" type="date" min={inn || today} value={out} onChange={(e) => setOut(e.target.value)} className={field} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        {filters.checkInDate ? (
          <button
            type="button"
            className={linkBtn}
            onClick={() => {
              go({ checkInDate: undefined, checkOutDate: undefined });
              close();
            }}
          >
            Clear dates
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          disabled={!ok}
          className={apply}
          onClick={() => {
            go({ checkInDate: inn, checkOutDate: out });
            close();
          }}
        >
          Apply
        </button>
      </div>
    </div>
  );
}

function PricePanel({ filters, go, close }: { filters: PublicFilters; go: Go; close: () => void }) {
  const [min, setMin] = useState(filters.minPrice === undefined ? "" : String(filters.minPrice));
  const [max, setMax] = useState(filters.maxPrice === undefined ? "" : String(filters.maxPrice));
  const num = (s: string) => (s.trim() === "" ? undefined : Number(s));
  const set = filters.minPrice !== undefined || filters.maxPrice !== undefined;

  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="rf-min" className={smallLabel}>
            Min per night
          </label>
          <input id="rf-min" type="number" min={0} step={1} inputMode="numeric" placeholder="Any" value={min} onChange={(e) => setMin(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="rf-max" className={smallLabel}>
            Max per night
          </label>
          <input id="rf-max" type="number" min={0} step={1} inputMode="numeric" placeholder="Any" value={max} onChange={(e) => setMax(e.target.value)} className={field} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        {set ? (
          <button
            type="button"
            className={linkBtn}
            onClick={() => {
              go({ minPrice: undefined, maxPrice: undefined });
              close();
            }}
          >
            Clear price
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className={apply}
          onClick={() => {
            go({ minPrice: num(min), maxPrice: num(max) });
            close();
          }}
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export default function RoomsFilterBar({ filters, issue }: { filters: PublicFilters; issue?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  // scroll: false keeps your place in the list while you keep changing filters.
  const go: Go = (next) => start(() => router.replace(`${ROOMS_PATH}${toQuery({ ...filters, page: 1, ...next })}`, { scroll: false }));

  const lo = filters.minPrice;
  const hi = filters.maxPrice;
  const datesSet = Boolean(filters.checkInDate && filters.checkOutDate);
  const datesText = filters.checkInDate && filters.checkOutDate ? `${fmtDay(filters.checkInDate)} \u2192 ${fmtDay(filters.checkOutDate)}` : "Add dates";
  const priceSet = lo !== undefined || hi !== undefined;
  const priceText = lo !== undefined && hi !== undefined ? `${lo} \u2013 ${hi}` : lo !== undefined ? `From ${lo}` : hi !== undefined ? `Up to ${hi}` : "Price";
  const active = Boolean(filters.type || filters.guests || priceSet || filters.checkInDate || issue);

  const guestOptions = [
    { value: "", label: "Any guests" },
    ...Array.from({ length: MAX_GUESTS }, (_, i) => ({ value: String(i + 1), label: `${i + 1} ${i === 0 ? "guest" : "guests"}` })),
  ];
  const typeOptions = [{ value: "", label: "Any type" }, ...ROOM_TYPES.map((t) => ({ value: t, label: TYPE_LABEL[t] }))];

  // Desktop: four columns that fill the row. While a filter is active a fifth, auto-sized column holds Clear.
  const cols = active ? "md:grid-cols-[1.25fr_1fr_1fr_1fr_auto]" : "md:grid-cols-[1.25fr_1fr_1fr_1fr]";

  return (
    <div className={`relative z-20 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div className={`grid grid-cols-2 gap-2.5 rounded-[20px] bg-card p-3 shadow-[var(--fy-shadow)] sm:p-3.5 md:gap-3 ${cols}`}>
        <Pop label="Dates" icon={CalendarDays} text={datesText} set={datesSet} className="min-w-0">
          {(close) => <DatesPanel filters={filters} go={go} close={close} />}
        </Pop>
        <Dropdown
          label="Guests"
          heading="Guests"
          icon={Users}
          value={String(filters.guests ?? "")}
          onChange={(v) => go({ guests: v ? Number(v) : undefined })}
          options={guestOptions}
          className="min-w-0 [&_button]:bg-muted"
        />
        <Dropdown
          label="Room type"
          heading="Room type"
          icon={BedDouble}
          value={filters.type ?? ""}
          onChange={(v) => go({ type: v ? (v as PublicFilters["type"]) : undefined })}
          options={typeOptions}
          className="min-w-0 [&_button]:bg-muted"
        />
        <Pop label="Price per night" icon={Wallet} text={priceText} set={priceSet} align="right" className="min-w-0">
          {(close) => <PricePanel filters={filters} go={go} close={close} />}
        </Pop>
        {active ? (
          <button
            type="button"
            onClick={() => start(() => router.replace(ROOMS_PATH, { scroll: false }))}
            className="fy-focus col-span-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-4 text-[14px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground md:col-span-1"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Clear
          </button>
        ) : null}
      </div>
      {issue ? (
        <p role="alert" className="mt-2 px-3 text-[13px] text-[var(--fy-rose)]">
          {issue}
        </p>
      ) : null}
    </div>
  );
}