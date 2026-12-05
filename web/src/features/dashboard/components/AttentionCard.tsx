// hm:dash-v1
import { Check } from "lucide-react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import type { AttentionCounts } from "../types";

const ITEMS: { key: keyof AttentionCounts; label: string; tone: "amber" | "rose" }[] = [
  { key: "overdueDepartures", label: "Overdue departures", tone: "rose" },
  { key: "noShows", label: "No-shows", tone: "rose" },
  { key: "refundsDue", label: "Refunds due", tone: "rose" },
  { key: "paymentsToReview", label: "Payments to review", tone: "amber" },
  { key: "unpaidInvoices", label: "Unpaid invoices", tone: "amber" },
  { key: "pendingOnlineBookings", label: "Pending online bookings", tone: "amber" },
];

const TONE = {
  amber: "text-[var(--fy-amber)] bg-[var(--fy-amber-bg)]",
  rose: "text-[var(--fy-rose)] bg-[var(--fy-rose-bg)]",
};

export default function AttentionCard({ attention, area, wide }: { attention: AttentionCounts; area: string; wide?: boolean }) {
  const rows = ITEMS.map((i) => ({ ...i, n: attention[i.key] ?? 0 })).sort((a, b) => Number(b.n > 0) - Number(a.n > 0));
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  return (
    <Card area={area} className="flex flex-col" label="Needs attention">
      <div className="flex items-center justify-between gap-3">
        <CardTitle>Needs attention</CardTitle>
        {total === 0 ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fy-soft)] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--fy-text)]">
            <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
            All clear
          </span>
        ) : (
          <span className="rounded-full bg-[var(--fy-amber-bg)] px-2.5 py-1 text-[12.5px] font-semibold text-[var(--fy-amber)]">{total}</span>
        )}
      </div>
      <ul className={`mt-4 grid gap-2.5 ${wide ? "sm:grid-cols-2" : ""}`}>
        {rows.map((r) => (
          <li key={r.key} className="flex items-center justify-between gap-3 rounded-[14px] bg-muted px-3.5 py-3">
            <span className={`text-[14px] ${r.n > 0 ? "font-medium" : "text-[var(--fy-faint)]"}`}>{r.label}</span>
            <span className={`min-w-7 rounded-md px-2 py-0.5 text-center text-[12px] font-semibold ${r.n > 0 ? TONE[r.tone] : "text-[var(--fy-faint)]"}`}>{r.n}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
