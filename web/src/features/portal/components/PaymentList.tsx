import Card from "@/features/shared/components/ui/Card";
import { formatAmount } from "@/features/shared/lib/money";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import type { Payment } from "../types";
import PayStatusBadge from "./PayStatusBadge";

export default function PaymentList({ payments }: { payments: Payment[] }) {
  if (payments.length === 0) return null;
  return (
    <Card>
      <h2 className="mb-3 text-[18px] font-semibold tracking-[-0.02em]">Your payments</h2>
      <ul className="divide-y divide-border">
        {payments.map((p) => (
          <li key={p.id} className="grid gap-1 py-3 first:pt-0 last:pb-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-semibold">{formatAmount(p.amount)}</span>
              <PayStatusBadge status={p.status} />
            </div>
            <p className="text-[13px] text-muted-foreground">
              Transaction {p.transactionId} &middot; {fmtDateTime(p.createdAt)}
            </p>
            {p.note ? <p className={`text-[13px] ${p.status === "REJECTED" ? "text-[var(--fy-rose)]" : "text-muted-foreground"}`}>{p.note}</p> : null}
          </li>
        ))}
      </ul>
    </Card>
  );
}