import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Card, { CardTitle } from "@/features/shared/components/ui/Card";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import { fmtDayFull, formatMoney } from "@/features/shared/lib/format";
import { fetchReservation } from "../api/queries";
import { RES_PATH, UUID_RE } from "../lib/constants";
import { fmtDateTime } from "../lib/dates";
import ReservationActions from "../components/ReservationActions";
import ReservationsError from "../components/ReservationsError";
import StatusBadge from "../components/StatusBadge";
import ReservationMoney from "@/features/billing/components/ReservationMoney";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
      <dt className="text-[13.5px] text-muted-foreground">{label}</dt>
      <dd className="min-w-0 text-right text-[14.5px] font-medium">{children}</dd>
    </div>
  );
}

const linkCls = "fy-focus rounded underline decoration-[var(--fy-600)] underline-offset-2 hover:text-[var(--fy-600)]";

export default async function ReservationDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const res = await fetchReservation(id);
  if (!res.ok) {
    if (res.status === 404) notFound();
    return <ReservationsError status={res.status} message={res.message} />;
  }
  const r = res.data;
  const label = `${r.guestName ?? "Guest"}, room ${r.roomNumber ?? ""}`;

  return (
    <>
      <Link href={RES_PATH} className="fy-focus mb-3 inline-flex items-center gap-1.5 rounded-full px-1 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Reservations
      </Link>

      <ViewHead id="hm-h-reservation" title={r.bookingCode ? `Booking ${r.bookingCode}` : "Reservation"} sub={`${r.guestName ?? "Guest"} in room ${r.roomNumber ?? ""}`}>
        <ReservationActions id={id} status={r.status} label={label} />
      </ViewHead>

      <div className="mb-3 flex flex-wrap items-center gap-2.5 px-1 sm:px-0">
        <StatusBadge status={r.status} />
        <span className="text-sm text-muted-foreground">{r.source === "ONLINE" ? "Booked online" : "Booked by staff"}</span>
        {r.status === "PENDING_PAYMENT" && r.holdExpiresAt ? <span className="text-sm text-[var(--fy-amber)]">Room held until {fmtDateTime(r.holdExpiresAt)}</span> : null}
      </div>

      <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
        <Card label="Stay">
          <CardTitle>Stay</CardTitle>
          <dl className="mt-4 divide-y divide-border">
            <Row label="Check-in">{fmtDayFull(r.checkInDate)}</Row>
            <Row label="Check-out">{fmtDayFull(r.checkOutDate)}</Row>
            <Row label="Nights">{r.nights ?? 0}</Row>
            <Row label="Guests">{r.numberOfGuests ?? 1}</Row>
            <Row label="Room">
              {r.roomId ? (
                <Link href={`${RES_PATH}?room=${r.roomId}`} className={linkCls} title="See every booking for this room">
                  Room {r.roomNumber}
                </Link>
              ) : (
                `Room ${r.roomNumber ?? ""}`
              )}
            </Row>
          </dl>
        </Card>

        <Card label="Guest and money">
          <CardTitle>Guest and payment</CardTitle>
          <dl className="mt-4 divide-y divide-border">
            <Row label="Guest">
              <Link href={`/dashboard/guests?q=${encodeURIComponent(r.guestName ?? "")}`} className={linkCls}>
                {r.guestName}
              </Link>
            </Row>
            {r.guestId ? (
              <Row label="Their bookings">
                <Link href={`${RES_PATH}?guest=${r.guestId}`} className={linkCls}>
                  See all
                </Link>
              </Row>
            ) : null}
            <Row label="Price per night">{formatMoney(r.pricePerNight)}</Row>
            <Row label="Total">{formatMoney(r.totalAmount)}</Row>
            {r.depositRequired ? <Row label="Deposit required">{formatMoney(r.depositRequired)}</Row> : null}
          </dl>
        </Card>

        <Card label="Timeline">
          <CardTitle>Timeline</CardTitle>
          <dl className="mt-4 divide-y divide-border">
            <Row label="Created">{fmtDateTime(r.createdAt)}</Row>
            <Row label="Checked in">{r.checkedInAt ? fmtDateTime(r.checkedInAt) : "Not yet"}</Row>
            <Row label="Checked out">{r.checkedOutAt ? fmtDateTime(r.checkedOutAt) : "Not yet"}</Row>
            <Row label="Last updated">{fmtDateTime(r.updatedAt)}</Row>
          </dl>
        </Card>

        <Card label="Notes">
          <CardTitle>Notes</CardTitle>
          <p className="mt-4 whitespace-pre-line text-[14.5px] text-muted-foreground">{r.notes || "No notes on this booking."}</p>
        </Card>

        <Suspense fallback={null}>
          <ReservationMoney reservationId={id} />
        </Suspense>
      </div>
    </>
  );
}