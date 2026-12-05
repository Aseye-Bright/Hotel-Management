"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { RES_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { ResFilters } from "../types";

const dateCls = "fy-focus h-11 rounded-full border-0 bg-card px-4 text-[14.5px] text-foreground";

export default function ReservationFilters({ filters }: { filters: ResFilters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<ResFilters>) => start(() => router.replace(`${RES_PATH}${toQuery({ ...filters, page: 1, ...next })}`));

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