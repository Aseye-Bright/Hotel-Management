// hm:dash-v1
"use client";

import { motion } from "motion/react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { E_P4 } from "@/features/shared/lib/motion";
import { formatMoney } from "@/features/shared/lib/format";
import type { MoneyStats } from "../types";

export default function MoneyCard({ money, area }: { money: MoneyStats; area: string }) {
  const invoiced = money.invoiced ?? 0;
  const paid = money.paid ?? 0;
  const share = invoiced > 0 ? Math.min(100, (paid / invoiced) * 100) : 0;
  const rows: { label: string; value: number; tone?: string }[] = [
    { label: "Invoiced", value: invoiced },
    { label: "Paid", value: paid },
    { label: "Outstanding", value: money.outstanding ?? 0, tone: (money.outstanding ?? 0) > 0 ? "text-[var(--fy-amber)]" : "" },
    { label: "Deposits held", value: money.depositsHeld ?? 0 },
    { label: "Refunds due", value: money.refundsDue ?? 0, tone: (money.refundsDue ?? 0) > 0 ? "text-[var(--fy-rose)]" : "" },
  ];
  return (
    <Card area={area} className="flex flex-col" label="Money">
      <CardTitle>Money</CardTitle>
      <p className="mt-4 text-[13px] text-muted-foreground">{Math.round(share)}% of invoiced amount collected</p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-muted">
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: E_P4, delay: 0.6 }}
          style={{ width: `${share}%` }}
          className="block h-full origin-left rounded-full bg-[var(--fy-700)]"
        />
      </div>
      <dl className="mt-5 grid gap-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 text-[14.5px]">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className={`font-semibold ${r.tone ?? ""}`}>{formatMoney(r.value)}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
