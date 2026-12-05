// hm:dash-v1
"use client";

import { motion } from "motion/react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import Avatar from "@/features/shared/components/ui/Avatar";
import { rowV } from "@/features/shared/lib/motion";
import { fmtDay } from "@/features/shared/lib/format";
import type { StayItem } from "../types";

const PILL = {
  done: "text-[var(--fy-text)] bg-[var(--fy-soft)]",
  prog: "text-[var(--fy-amber)] bg-[var(--fy-amber-bg)]",
  pend: "text-[var(--fy-rose)] bg-[var(--fy-rose-bg)]",
};

const STATUS: Record<string, { label: string; tone: keyof typeof PILL }> = {
  CONFIRMED: { label: "Expected", tone: "prog" },
  PENDING_PAYMENT: { label: "Awaiting payment", tone: "pend" },
  CHECKED_IN: { label: "Checked in", tone: "done" },
  CHECKED_OUT: { label: "Checked out", tone: "done" },
  CANCELLED: { label: "Cancelled", tone: "pend" },
};

export default function StayList({
  title,
  items,
  kind,
  area,
  empty,
}: {
  title: string;
  items: StayItem[];
  kind: "arrivals" | "departures";
  area: string;
  empty: string;
}) {
  return (
    <Card area={area} className="flex flex-col" label={title}>
      <div className="flex items-center justify-between gap-3">
        <CardTitle>{title}</CardTitle>
        <span className="rounded-full bg-[var(--fy-soft)] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--fy-text)]">{items.length}</span>
      </div>
      {items.length === 0 ? (
        <p className="mt-4 text-[14px] text-[var(--fy-faint)]">{empty}</p>
      ) : (
        <ul className="fy-scroll mt-4 grid max-h-[340px] gap-3.5 overflow-y-auto overscroll-contain pr-1">
          {items.map((s, i) => {
            const st = STATUS[s.status ?? ""] ?? { label: s.status ?? "", tone: "prog" as const };
            const n = s.numberOfGuests ?? 1;
            return (
              <motion.li key={s.reservationId ?? `${s.bookingCode}-${i}`} custom={Math.min(i, 8)} variants={rowV} className="flex items-center gap-3.5">
                <Avatar name={s.guestName || "Guest"} size={42} />
                <span className="grid min-w-0 flex-1">
                  <span className="truncate text-[15px] font-medium">{s.guestName}</span>
                  <span className="truncate text-[12.5px] text-[var(--fy-faint)]">
                    Room {s.roomNumber} &middot; {n} {n === 1 ? "guest" : "guests"} &middot; {kind === "arrivals" ? `until ${fmtDay(s.checkOutDate)}` : `since ${fmtDay(s.checkInDate)}`}
                  </span>
                </span>
                <span className={`flex-none rounded-md px-2 py-0.5 text-[11px] font-medium shadow-[inset_0_0_0_1px_currentColor] ${PILL[st.tone]}`}>{st.label}</span>
              </motion.li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
