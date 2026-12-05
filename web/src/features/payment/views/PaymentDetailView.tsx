// hm:pay-v1
import Link from "next/link";
import { notFound } from "next/navigation";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { DetailRow, LoadError } from "@/features/shared/components/ui/ListStates";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { formatAmount } from "@/features/shared/lib/money";
import { UUID } from "@/features/shared/lib/search";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchPayment } from "../api/queries";
import PaymentActions from "../components/PaymentActions";
import PaymentStatusBadge from "../components/PaymentStatusBadge";
import { PAY_PATH } from "../lib/constants";

export default async function PaymentDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const res = await fetchPayment(id);
  if (!res.ok) {
    if (res.status === 404) notFound();
    return <LoadError message={res.message} href={PAY_PATH} back="Back to payments" />;
  }
  const p = res.data;

  return (
    <>
      <Link href={PAY_PATH} className="fy-focus mb-3 inline-block rounded-full px-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        Back to payments
      </Link>
      <ViewHead id="hm-h-payment" title="Payment" sub={`${formatAmount(p.amount)} from ${p.guestName ?? "guest"}`}>
        <PaymentActions payment={p} />
      </ViewHead>
      <div className="mb-3 px-1 sm:px-0">
        <PaymentStatusBadge status={p.status} />
      </div>
      <Card label="Payment details">
        <CardTitle>Details</CardTitle>
        <dl className="mt-4 divide-y divide-border">
          <DetailRow label="Booking">
            {p.reservationId ? (
              <Link href={`/dashboard/reservations/${p.reservationId}`} className="fy-focus rounded underline underline-offset-2">
                {p.bookingCode || "View booking"}
              </Link>
            ) : (
              p.bookingCode
            )}
          </DetailRow>
          <DetailRow label="Amount">{formatAmount(p.amount)}</DetailRow>
          <DetailRow label="Transaction ID">{p.transactionId}</DetailRow>
          <DetailRow label="Sender number">{p.senderNumber}</DetailRow>
          <DetailRow label="Submitted">{fmtDateTime(p.createdAt)}</DetailRow>
          <DetailRow label="Decided">{p.decidedAt ? fmtDateTime(p.decidedAt) : "Not yet"}</DetailRow>
          {p.note ? <DetailRow label="Note">{p.note}</DetailRow> : null}
        </dl>
      </Card>
    </>
  );
}
