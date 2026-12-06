"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, X } from "lucide-react";
import Seg from "@/features/shared/components/ui/Seg";
import { RES_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { ResFilters, ResStatus } from "../types";

const dateCls = "fy-focus h-11 w-full rounded-full border-0 bg-muted px-4 text-[14.5px] text-foreground";

type StatusPick = "ALL" | ResStatus;
const STATUS_OPTIONS: { id: StatusPick; label: string }[] = [{ id: "ALL", label: "All" }, ...STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] }))];

const short = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const summary = (from?: string, to?: string) => (from && to ? `${short(from)} \u2013 ${short(to)}` : from ? `From ${short(from)}` : to ? `Until ${short(to)}` : "Dates");

/** One button that opens a small card with the From and To dates. */
function DatesMenu({ from, to, onChange }: { from?: string; to?: string; onChange: (next: { from?: string; to?: string }) => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLInputElement>(null);
  const panelId = useId();
  const active = Boolean(from || to);

  useEffect(() => {
    if (!open) return;
    first.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative ml-auto">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((o) => !o)}
        className={`fy-focus inline-flex h-[50px] items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors ${
          active ? "bg-[var(--fy-soft)] text-foreground shadow-[inset_0_0_0_2px_var(--fy-600)]" : "bg-card text-muted-foreground shadow-[var(--fy-shadow)] hover:text-foreground"
        }`}
      >
        <CalendarDays className="h-[18px] w-[18px]" aria-hidden="true" />
        {summary(from, to)}
      </button>
      {open ? (
        <div id={panelId} role="group" aria-label="Filter by dates" className="absolute right-0 top-[calc(100%+8px)] z-30 grid w-[min(92vw,300px)] gap-3 rounded-[20px] bg-card p-4 shadow-[var(--fy-shadow)]">
          <label className="grid gap-1.5 text-[13.5px] font-medium text-muted-foreground">
            From
            <input ref={first} type="date" value={from ?? ""} max={to || undefined} onChange={(e) => onChange({ from: e.target.value || undefined })} className={dateCls} />
          </label>
          <label className="grid gap-1.5 text-[13.5px] font-medium text-muted-foreground">
            To
            <input type="date" value={to ?? ""} min={from || undefined} onChange={(e) => onChange({ to: e.target.value || undefined })} className={dateCls} />
          </label>
          <div className="flex items-center justify-between gap-2">
            {active ? (
              <button type="button" onClick={() => onChange({ from: undefined, to: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
                <X className="h-4 w-4" aria-hidden="true" />
                Clear dates
              </button>
            ) : (
              <span />
            )}
            <button type="button" onClick={() => setOpen(false)} className="fy-primary fy-focus h-10 rounded-full px-5 text-sm font-medium">
              Done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Guest-name search lives in the top bar (TopSearch); this holds the status bar and the dates. */
export default function ReservationFilters({ filters }: { filters: ResFilters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<ResFilters>) => start(() => router.replace(`${RES_PATH}${toQuery({ ...filters, page: 1, ...next })}`));
  const scoped = filters.guestId || filters.roomId;

  return (
    <div className={`mb-4 grid gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <Seg id="res-status" label="Reservation status" options={STATUS_OPTIONS} value={filters.status ?? "ALL"} onChange={(v) => go({ status: v === "ALL" ? undefined : v })} />
        <DatesMenu from={filters.from} to={filters.to} onChange={go} />
      </div>

      {scoped ? (
        <div className="flex">
          <button type="button" onClick={() => go({ guestId: undefined, roomId: undefined })} className="fy-focus inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--fy-soft)] px-3.5 text-sm font-medium">
            {filters.guestId ? "One guest only" : "One room only"}
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}