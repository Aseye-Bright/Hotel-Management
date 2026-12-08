import Card from "@/features/shared/components/ui/Card";
import { formatAmount } from "@/features/shared/lib/money";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { NETWORK_LABEL } from "../lib/constants";
import type { Instructions } from "../types";

export default function PaymentInstructions({ info }: { info: Instructions }) {
  const rows: [string, string][] = [
    ["Network", info.network ? NETWORK_LABEL[info.network] : "-"],
    ["Send to", info.momoNumber ?? "-"],
    ["Account name", info.accountName ?? "-"],
    ["Amount", formatAmount(info.amount)],
    ["Reference", info.reference ?? "-"],
  ];
  if (info.payBefore) rows.push(["Pay before", `${fmtDateTime(info.payBefore)}`]);

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h2 className="text-[18px] font-semibold tracking-[-0.02em]">Pay your deposit</h2>
        <p className="mt-1 text-[13.5px] text-muted-foreground">Send the amount below by Mobile Money. Use the reference so we can match your payment, then tell us the transaction details underneath.</p>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 rounded-2xl bg-muted p-4 text-[14px]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="min-w-0 wrap-break-word text-right font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}