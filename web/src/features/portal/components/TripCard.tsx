import Link from "next/link";
import Card from "@/features/shared/components/ui/Card";
import { formatMoney } from "@/features/shared/lib/format";
import { fmtDateTime } from "@/features/reservation/lib/dates";
import { TRIPS_PATH } from "../lib/constants";
import { fmtLongDay, plural } from "../lib/format";
import type { Reservation } from "../types";
import TripStatusBadge from "./TripStatusBadge";

export default function TripCard({ trip }: { trip: Reservation }) {
  const href = `${TRIPS_PATH}/${trip.id}`;
  const due = trip.status === "PENDING_PAYMENT";

  return (
    <Card as="article" lift className="flex flex-col gap-3 !p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
            <Link href={href} className="fy-focus rounded-md hover:underline">
              Room {trip.roomNumber}
            </Link>
          </h3>
          <p className="text-[13px] text-muted-foreground">
            {fmtLongDay(trip.checkInDate)} to {fmtLongDay(trip.checkOutDate)}
          </p>
        </div>
        <TripStatusBadge status={trip.status} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-muted-foreground">
        <span>
          {plural(trip.nights ?? 0, "night", "nights")} &middot; {plural(trip.numberOfGuests ?? 1, "guest", "guests")}
          {trip.bookingCode ? <> &middot; {trip.bookingCode}</> : null}
        </span>
        <span className="text-[15px] font-semibold text-foreground">{formatMoney(trip.totalAmount)}</span>
      </div>

      {due ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--fy-amber-bg)] px-3 py-2.5 text-[13px] text-[var(--fy-amber)]">
          <span>Deposit due{trip.holdExpiresAt ? ` before ${fmtDateTime(trip.holdExpiresAt)}` : ""}</span>
          <Link href={href} className="fy-focus rounded-md font-semibold underline">
            Complete payment
          </Link>
        </div>
      ) : null}
    </Card>
  );
}