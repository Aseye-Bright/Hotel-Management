"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import Seg from "@/features/shared/components/ui/Seg";
import { RES_PATH, STATUSES, STATUS_LABEL } from "../lib/constants";
import { toQuery } from "../lib/filters";
import type { ResFilters, ResStatus } from "../types";

const dateCls = "fy-focus h-11 rounded-full border-0 bg-card px-4 text-[14.5px] text-foreground";

type StatusPick = "ALL" | ResStatus;
const STATUS_OPTIONS: { id: StatusPick; label: string }[] = [{ id: "ALL", label: "All" }, ...STATUSES.map((s) => ({ id: s, label: STATUS_LABEL[s] }))];

/** Guest-name search lives in the top bar (TopSearch); this holds the status bar and the dates. */
export default function ReservationFilters({ filters }: { filters: ResFilters }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: Partial<ResFilters>) => start(() => router.replace(`${RES_PATH}${toQuery({ ...filters, page: 1, ...next })}`));
  const scoped = filters.guestId || filters.roomId;

  return (
    <div className={`mb-4 grid gap-3 transition-opacity ${pending ? "opacity-70" : ""}`}>
      <div className="flex">
        <Seg id="res-status" label="Reservation status" options={STATUS_OPTIONS} value={filters.status ?? "ALL"} onChange={(v) => go({ status: v === "ALL" ? undefined : v })} />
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