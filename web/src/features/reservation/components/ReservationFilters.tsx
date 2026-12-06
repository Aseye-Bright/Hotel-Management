"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { RES_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { ResFilters } from "../types";

const dateCls = "fy-focus h-11 rounded-full border-0 bg-card px-4 text-[14.5px] text-foreground";

export default function ReservationFilters({ filters }: { filters: ResFilters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<ResFilters>) => start(() => router.replace(`${RES_PATH}${toQuery({ ...filters, page: 1, ...next })}`));
  const [q, setQ] = useState(filters.guestName ?? "");

  // Search as you type, after a short pause. go() also sends the list back to page 1.
  useEffect(() => {
    const next = q.trim() || undefined;
    if (next === filters.guestName) return;
    const t = setTimeout(() => go({ guestName: next }), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const chip = (on: boolean) =>
    `fy-focus h-9 flex-none whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors ${
      on ? "bg-[var(--fy-soft)] text-foreground shadow-[inset_0_0_0_2px_var(--fy-600)]" : "bg-card text-muted-foreground shadow-[inset_0_0_0_1.5px_var(--border)] hover:text-foreground"
    }`;
  const scoped = filters.guestId || filters.roomId;

  return (
    <div className={`mb-4 grid gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div role="group" aria-label="Reservation status" className="fy-noscroll flex gap-1.5 overflow-x-auto">
        <button type="button" aria-pressed={!filters.status} onClick={() => go({ status: undefined })} className={chip(!filters.status)}>
          All
        </button>
        {STATUSES.map((s) => (
          <button key={s} type="button" aria-pressed={filters.status === s} onClick={() => go({ status: s })} className={chip(filters.status === s)}>
            {STATUS_LABEL[s]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <label className="relative flex items-center">
          <span className="sr-only">Search by guest name</span>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={q}
            maxLength={80}
            autoComplete="off"
            placeholder="Search guest name"
            onChange={(e) => setQ(e.target.value)}
            className={`${dateCls} w-full min-w-[220px] pl-10 pr-10 placeholder:text-[var(--fy-faint)] sm:w-[280px] [&::-webkit-search-cancel-button]:hidden`}
          />
          {q ? (
            <button type="button" aria-label="Clear name search" onClick={() => setQ("")} className="fy-focus absolute right-2 grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </label>
        <label className="flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground">
          From
          <input type="date" value={filters.from ?? ""} max={filters.to || undefined} onChange={(e) => go({ from: e.target.value || undefined })} className={dateCls} />
        </label>
        <label className="flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground">
          To
          <input type="date" value={filters.to ?? ""} min={filters.from || undefined} onChange={(e) => go({ to: e.target.value || undefined })} className={dateCls} />
        </label>
        {filters.from || filters.to ? (
          <button type="button" onClick={() => go({ from: undefined, to: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground">
            <X className="h-4 w-4" aria-hidden="true" />
            Clear dates
          </button>
        ) : null}
        {scoped ? (
          <button type="button" onClick={() => go({ guestId: undefined, roomId: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--fy-soft)] px-3.5 text-sm font-medium">
            {filters.guestId ? "One guest only" : "One room only"}
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}