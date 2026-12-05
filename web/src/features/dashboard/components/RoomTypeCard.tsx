// hm:dash-v1
"use client";

import { motion } from "motion/react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { E_P4 } from "@/features/shared/lib/motion";
import { formatMoney } from "@/features/shared/lib/format";
import type { TypeRow } from "../lib/overview";

const FILL = ["bg-[var(--fy-700)]", "bg-[var(--fy-400)]", "bg-[var(--fy-strong)]"];

export default function RoomTypeCard({ rows, area }: { rows: TypeRow[]; area: string }) {
  const max = Math.max(0, ...rows.map((r) => r.revenue));
  return (
    <Card area={area} className="flex flex-col" label="Revenue by room type">
      <CardTitle>Revenue by room type</CardTitle>
      {rows.length === 0 ? (
        <p className="mt-4 text-[14px] text-[var(--fy-faint)]">No stays recorded in this period.</p>
      ) : (
        <ul className="mt-5 grid gap-5">
          {rows.map((r, i) => (
            <li key={r.type}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[15px] font-medium">{r.label}</span>
                <span className="text-[15px] font-semibold">{formatMoney(r.revenue)}</span>
              </div>
              <div className="mt-2 h-3.5 overflow-hidden rounded-full bg-muted">
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, ease: E_P4, delay: 0.6 + i * 0.1 }}
                  style={{ width: `${max > 0 ? Math.max(3, (r.revenue / max) * 100) : 0}%` }}
                  className={`block h-full origin-left rounded-full ${FILL[i % FILL.length]}`}
                />
              </div>
              <p className="mt-1.5 text-[12.5px] text-[var(--fy-faint)]">{r.nights} room-nights sold</p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
