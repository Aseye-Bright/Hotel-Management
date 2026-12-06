import Link from "next/link";
import { BedDouble, CalendarRange } from "lucide-react";
import { fmtDay, formatMoney } from "@/features/shared/lib/format";
import { RES_PATH } from "../lib/constants";
import type { Reservation } from "../types";
import ReservationActions from "./ReservationActions";
import StatusBadge from "./StatusBadge";

export default function ReservationRow({ r }: { r: Reservation }) {
  const label = `${r.guestName ?? "Guest"}, room ${r.roomNumber ?? ""}`;
  return (
    <li className="grid grid-cols-1 gap-3 py-3.5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.2fr)_auto] md:items-center md:gap-5">
      <Link href={r.id ? `${RES_PATH}/${r.id}` : RES_PATH} className="fy-focus -m-1 min-w-0 rounded-xl p-1 hover:bg-muted/60">
        <p className="truncate font-medium">{r.guestName || "Guest"}</p>
        <p className="truncate text-[13px] text-muted-foreground">
          {r.bookingCode ? `${r.bookingCode} · ` : ""}
          {r.source === "ONLINE" ? "Booked online" : "Booked by staff"}
        </p>
      </Link>

      <div className="grid gap-1 text-[13.5px] text-muted-foreground">
        <p className="flex items-center gap-1.5">
          <BedDouble className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
          Room {r.roomNumber} · {r.numberOfGuests ?? 1} {r.numberOfGuests === 1 ? "guest" : "guests"}
        </p>
        <p className="flex items-center gap-1.5">
          <CalendarRange className="h-3.5 w-3.5 flex-none" aria-hidden="true" />
          {fmtDay(r.checkInDate)} to {fmtDay(r.checkOutDate)} · {r.nights ?? 0} {r.nights === 1 ? "night" : "nights"}
        </p>
      </div>

      <div className="flex flex-col gap-3 md:items-end md:justify-center">
        <div className="flex w-full items-center justify-between gap-2.5 md:w-auto md:flex-col md:items-end md:justify-start md:gap-1">
          <StatusBadge status={r.status} />
          <span className="text-[15px] font-semibold">{formatMoney(r.totalAmount)}</span>
        </div>
        {r.id ? <ReservationActions id={r.id} status={r.status} label={label} compact /> : null}
      </div>
    </li>
  );
}