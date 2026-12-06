"use client";

import { useState, useTransition } from "react";
import { runReservationAction } from "../api/actions";
import type { ResAction, ResStatus } from "../types";
import CancelDialog from "./CancelDialog";

/** Check in / check out / cancel, shown only when the reservation's status allows it. */
export default function ReservationActions({ id, status, label, compact = false }: { id: string; status?: ResStatus; label: string; compact?: boolean }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  const [cancelling, setCancelling] = useState(false);

  if (status !== "CONFIRMED" && status !== "CHECKED_IN") return null;

  const run = (kind: Exclude<ResAction, "cancel">) => {
    setError(undefined);
    start(async () => {
      const r = await runReservationAction(id, kind);
      if (r && !r.ok) setError(r.message);
    });
  };

  const size = compact ? "h-10 px-4 text-[14px]" : "h-12 px-6 text-[15px]";
  const base = `fy-focus inline-flex ${size} ${compact ? "flex-1 md:flex-initial" : ""} items-center justify-center whitespace-nowrap rounded-full font-medium disabled:cursor-not-allowed disabled:opacity-60`;

  return (
    <div className={`flex flex-col gap-1.5 ${compact ? "items-stretch md:items-end" : "items-stretch sm:items-end"}`}>
      <div className="flex gap-2">
        {status === "CONFIRMED" ? (
          <>
            <button type="button" disabled={pending} onClick={() => run("check-in")} className={`${base} fy-primary`}>
              {pending ? "Checking in…" : "Check in"}
            </button>
            <button type="button" disabled={pending} onClick={() => setCancelling(true)} className={`${base} fy-ghost`}>
              Cancel
            </button>
          </>
        ) : (
          <button type="button" disabled={pending} onClick={() => run("check-out")} className={`${base} fy-primary`}>
            {pending ? "Checking out…" : "Check out"}
          </button>
        )}
      </div>
      {error ? (
        <p role="alert" className="max-w-[260px] text-right text-[12.5px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
      {cancelling ? <CancelDialog id={id} label={label} onClose={() => setCancelling(false)} /> : null}
    </div>
  );
}