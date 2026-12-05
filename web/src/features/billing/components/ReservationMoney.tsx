// hm:pay-v1
import Link from "next/link";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { formatAmount } from "@/features/shared/lib/money";
import { fetchPayments } from "@/features/payment/api/queries";
import PaymentActions from "@/features/payment/components/PaymentActions";
import PaymentStatusBadge from "@/features/payment/components/PaymentStatusBadge";
import { PAY_PATH } from "@/features/payment/lib/constants";
import { fetchInvoices } from "../api/queries";
import { BILL_PATH } from "../lib/constants";
import InvoiceStatusBadge from "./InvoiceStatusBadge";
import PayInvoice from "./PayInvoice";

const linkCls = "fy-focus rounded font-medium underline underline-offset-2";

/** The payment and invoice cards on a booking. A card the signed-in role may not read (403) is left out. */
export default async function ReservationMoney({ reservationId }: { reservationId: string }) {
  const [payments, invoices] = await Promise.all([fetchPayments({ page: 1, reservation: reservationId }), fetchInvoices({ page: 1, reservation: reservationId })]);

  return (
    <>
      {!payments.ok && payments.status === 403 ? null : (
        <Card label="Deposit payments">
          <CardTitle>Deposit payments</CardTitle>
          {!payments.ok ? (
            <p className="mt-4 text-sm text-[var(--fy-rose)]">{payments.message}</p>
          ) : (payments.data.content ?? []).length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No payments submitted for this booking.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {(payments.data.content ?? []).map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-2.5 py-2.5 first:pt-0 last:pb-0">
                  <Link href={`${PAY_PATH}/${p.id}`} className={linkCls}>
                    {formatAmount(p.amount)}
                  </Link>
                  <PaymentStatusBadge status={p.status} />
                  <PaymentActions payment={p} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
      {!invoices.ok && invoices.status === 403 ? null : (
        <Card label="Invoice">
          <CardTitle>Invoice</CardTitle>
          {!invoices.ok ? (
            <p className="mt-4 text-sm text-[var(--fy-rose)]">{invoices.message}</p>
          ) : (invoices.data.content ?? []).length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No invoice for this booking yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {(invoices.data.content ?? []).map((i) => (
                <li key={i.id} className="flex flex-wrap items-center justify-between gap-2.5 py-2.5 first:pt-0 last:pb-0">
                  <Link href={`${BILL_PATH}/${i.id}`} className={linkCls}>
                    {i.invoiceNumber}
                  </Link>
                  <span className="text-sm text-muted-foreground">Balance {formatAmount(i.balanceDue)}</span>
                  <InvoiceStatusBadge status={i.status} />
                  <PayInvoice invoice={i} />
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </>
  );
}
