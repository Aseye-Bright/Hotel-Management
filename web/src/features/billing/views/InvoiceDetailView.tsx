// hm:pay-v1
import Link from "next/link";
import { notFound } from "next/navigation";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import { DetailRow, LoadError } from "@/features/shared/components/ui/ListStates";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fmtDayFull } from "@/features/shared/lib/format";
import { formatAmount } from "@/features/shared/lib/money";
import { UUID } from "@/features/shared/lib/search";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { fetchInvoice } from "../api/queries";
import InvoiceStatusBadge from "../components/InvoiceStatusBadge";
import PayInvoice from "../components/PayInvoice";
import { BILL_PATH, METHOD_LABEL } from "../lib/constants";

export default async function InvoiceDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const res = await fetchInvoice(id);
  if (!res.ok) {
    if (res.status === 404) notFound();
    return <LoadError message={res.message} href={BILL_PATH} back="Back to billing" />;
  }
  const i = res.data;

  return (
    <>
      <Link href={BILL_PATH} className="fy-focus mb-3 inline-block rounded-full px-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        Back to billing
      </Link>
      <ViewHead id="hm-h-invoice" title={`Invoice ${i.invoiceNumber ?? ""}`} sub={`${i.guestName ?? "Guest"} in room ${i.roomNumber ?? ""}`}>
        <PayInvoice invoice={i} />
      </ViewHead>
      <div className="mb-3 px-1 sm:px-0">
        <InvoiceStatusBadge status={i.status} />
      </div>
      <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
        <Card label="Stay">
          <CardTitle>Stay</CardTitle>
          <dl className="mt-4 divide-y divide-border">
            <DetailRow label="Check-in">{fmtDayFull(i.checkInDate)}</DetailRow>
            <DetailRow label="Check-out">{fmtDayFull(i.checkOutDate)}</DetailRow>
            <DetailRow label="Nights">{i.nights ?? 0}</DetailRow>
            {i.reservationId ? (
              <DetailRow label="Booking">
                <Link href={`/dashboard/reservations/${i.reservationId}`} className="fy-focus rounded underline underline-offset-2">
                  View booking
                </Link>
              </DetailRow>
            ) : null}
          </dl>
        </Card>
        <Card label="Amounts">
          <CardTitle>Amounts</CardTitle>
          <dl className="mt-4 divide-y divide-border">
            <DetailRow label="Price per night">{formatAmount(i.pricePerNight)}</DetailRow>
            <DetailRow label="Total">{formatAmount(i.totalAmount)}</DetailRow>
            <DetailRow label="Deposit paid">{formatAmount(i.depositPaid)}</DetailRow>
            <DetailRow label="Balance due">{formatAmount(i.balanceDue)}</DetailRow>
            <DetailRow label="Issued">{fmtDateTime(i.createdAt)}</DetailRow>
            {i.paidAt ? <DetailRow label="Paid">{fmtDateTime(i.paidAt)}</DetailRow> : null}
            {i.paymentMethod ? <DetailRow label="Method">{METHOD_LABEL[i.paymentMethod]}</DetailRow> : null}
          </dl>
        </Card>
      </div>
    </>
  );
}
