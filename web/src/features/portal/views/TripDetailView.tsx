import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import { formatAmount } from "@/features/shared/lib/money";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { UUID_RE } from "@/features/reservation/lib/constants";
import { fetchTrip, fetchTripPayments } from "../api/queries";
import CancelTrip from "../components/CancelTrip";
import PaymentInstructions from "../components/PaymentInstructions";
import PaymentList from "../components/PaymentList";
import SubmitPaymentForm from "../components/SubmitPaymentForm";
import TripStatusBadge from "../components/TripStatusBadge";
import { CANCELLABLE, PORTAL_PATH } from "../lib/constants";
import { fmtLongDay, plural } from "../lib/format";
import { requireGuest } from "../lib/guard";

export default async function TripDetailView({ params }: { params: Promise<{ id: string }> }) {
  await requireGuest();
  const { id } = await params;
  if (!UUID_RE.test(id)) notFound();

  const [trip, paid] = await Promise.all([fetchTrip(id), fetchTripPayments(id)]);
  if (!trip.ok) {
    if ([400, 403, 404].includes(trip.status)) notFound();
    return <LoadError message={trip.message} href={PORTAL_PATH} back="Back to my trips" />;
  }
  const { reservation: r, payment: instructions } = trip.data;
  if (!r) notFound();

  const payments = paid.ok ? paid.data : [];
  const awaiting = r.status === "PENDING_PAYMENT";
  const submitted = payments.some((p) => p.status === "SUBMITTED");
  const canCancel = r.status ? CANCELLABLE.some((s) => s === r.status) : false;

  const rows: [string, string][] = [
    ["Check-in", fmtLongDay(r.checkInDate)],
    ["Check-out", fmtLongDay(r.checkOutDate)],
    ["Length of stay", plural(r.nights ?? 0, "night", "nights")],
    ["Guests", String(r.numberOfGuests ?? 1)],
    ["Price per night", formatAmount(r.pricePerNight)],
    ["Total", formatAmount(r.totalAmount)],
  ];
  if (r.depositRequired) rows.push(["Deposit", formatAmount(r.depositRequired)]);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      <Link href={PORTAL_PATH} className="fy-focus inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All trips
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3 px-1">
        <div>
          <h1 className="text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.03em]">Room {r.roomNumber}</h1>
          {r.bookingCode ? <p className="mt-1 text-[14px] text-muted-foreground">Booking code {r.bookingCode}</p> : null}
        </div>
        <TripStatusBadge status={r.status} />
      </div>

      {awaiting ? (
        <p className="rounded-2xl bg-[var(--fy-amber-bg)] px-4 py-3 text-[14px] font-medium text-[var(--fy-amber)]">
          {r.holdExpiresAt ? `Your dates are held until ${fmtDateTime(r.holdExpiresAt)}. Pay the deposit before then or the room is released.` : "Your dates are held while you pay the deposit."}
        </p>
      ) : null}

      {awaiting && submitted ? (
        <p role="status" className="rounded-2xl bg-[var(--fy-soft)] px-4 py-3 text-[14px] font-medium text-[var(--fy-text)]">
          We have your payment details. The front desk is checking them and will confirm your booking shortly.
        </p>
      ) : null}

      {awaiting && !submitted && instructions ? <PaymentInstructions info={instructions} /> : null}
      {awaiting && !submitted && r.id ? <SubmitPaymentForm reservationId={r.id} /> : null}

      <Card>
        <h2 className="mb-3 text-[18px] font-semibold tracking-[-0.02em]">Stay details</h2>
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 text-[14px]">
          {rows.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="text-muted-foreground">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        {r.notes ? <p className="mt-4 rounded-xl bg-muted p-3 text-[13.5px] text-muted-foreground">{r.notes}</p> : null}
      </Card>

      <PaymentList payments={payments} />

      {canCancel && r.id ? (
        <div className="flex justify-end">
          <CancelTrip id={r.id} hasDeposit={r.status === "CONFIRMED"} />
        </div>
      ) : null}
    </div>
  );
}