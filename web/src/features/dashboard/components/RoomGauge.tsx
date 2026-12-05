// hm:dash-v1
"use client";

import { useId } from "react";
import { motion } from "motion/react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { useCountUp } from "@/features/shared/hooks/useCountUp";
import { E_INOUT } from "@/features/shared/lib/motion";
import type { RoomBoard } from "../types";

export default function RoomGauge({ board, area }: { board: RoomBoard; area: string }) {
  const raw = useId();
  const pid = `hm-hatch-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const total = board.total ?? 0;
  const occupied = board.occupied ?? 0;
  const cleaning = board.cleaning ?? 0;
  const maintenance = board.maintenance ?? 0;
  const available = board.available ?? 0;
  const share = (n: number) => (total ? (n / total) * 100 : 0);
  const pct = useCountUp(Math.round(share(occupied)), { duration: 1.3, delay: 0.5 });

  const parts = [
    { k: "occupied", n: occupied, stroke: "var(--fy-700)" },
    { k: "cleaning", n: cleaning, stroke: "var(--fy-strong)" },
    { k: "maintenance", n: maintenance, stroke: `url(#${pid})` },
  ];
  let at = 0;
  const segs = parts.map((s) => {
    const len = share(s.n);
    const r = { ...s, len, off: -at };
    at += len;
    return r;
  });
  const D = "M32 120a98 98 0 0 1 196 0";

  return (
    <Card area={area} className="flex flex-col" label="Rooms right now">
      <CardTitle>Rooms right now</CardTitle>
      <div className="relative mx-auto mt-3 grid w-full max-w-[290px] flex-1 place-items-end">
        <svg viewBox="0 0 260 142" className="h-auto w-full overflow-visible" aria-hidden="true">
          <defs>
            <pattern id={pid} patternUnits="userSpaceOnUse" width="8" height="8">
              <rect width="8" height="8" style={{ fill: "var(--card)" }} />
              <path d="M-2 2l4-4M0 8l8-8M6 10l4-4" style={{ stroke: "var(--fy-hatch)", strokeWidth: 2 }} />
            </pattern>
          </defs>
          <path d={D} pathLength={100} fill="none" strokeWidth={44} strokeLinecap="round" style={{ stroke: "var(--muted)" }} />
          {[...segs].reverse().map((s, i) => (
            <motion.path
              key={s.k}
              d={D}
              pathLength={100}
              fill="none"
              strokeWidth={44}
              strokeLinecap="round"
              style={{ stroke: s.stroke }}
              initial={{ strokeDasharray: "0 100", strokeDashoffset: 0, opacity: 0 }}
              animate={{ strokeDasharray: `${s.len} 100`, strokeDashoffset: s.off, opacity: s.len < 0.5 ? 0 : 1 }}
              transition={{ duration: 1.3, ease: E_INOUT, delay: 0.45 + (2 - i) * 0.08 }}
            />
          ))}
        </svg>
        <p className="absolute inset-x-0 bottom-0 grid justify-items-center">
          <span className="text-[44px] font-semibold leading-none tracking-[-0.05em] xl:text-[48px]">{Math.round(pct)}%</span>
          <span className="mt-1 text-[13px] text-muted-foreground">
            {occupied} of {total} rooms occupied
          </span>
        </p>
      </div>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[13px] text-muted-foreground">
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-4 w-4 rounded-full bg-[var(--fy-700)]" />
          Occupied {occupied}
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-4 w-4 rounded-full bg-[var(--fy-strong)]" />
          Cleaning {cleaning}
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="fy-sw-hatch h-4 w-4 rounded-full" />
          Maintenance {maintenance}
        </li>
        <li className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-4 w-4 rounded-full bg-muted shadow-[inset_0_0_0_1.5px_var(--border)]" />
          Available {available}
        </li>
      </ul>
    </Card>
  );
}
