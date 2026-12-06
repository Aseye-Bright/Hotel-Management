import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, BedDouble } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import { formatMoney } from "@/features/shared/lib/format";
import type { Search } from "@/features/shared/lib/search";
import { UUID_RE } from "@/features/reservation/lib/constants";
import { TYPE_LABEL } from "@/features/room/lib/constants";
import { fetchPublicRoom } from "@/features/catalog/api/queries";
import { ROOMS_PATH } from "@/features/catalog/lib/constants";
import { nightsBetween, parseFilters, stayQuery } from "@/features/catalog/lib/filters";
import BookPanel from "../components/BookPanel";
import { fmtLongDay, plural } from "../lib/format";
import { requireGuest } from "../lib/guard";

export default async function BookView({ params, searchParams }: { params: Promise<{ roomId: string }>; searchParams: Promise<Search> }) {
  await connection();
  await requireGuest();
  const { roomId } = await params;
  if (!UUID_RE.test(roomId)) notFound();

  const { filters } = parseFilters(await searchParams);
  const back = `${ROOMS_PATH}/${roomId}${stayQuery(filters)}`;
  const { checkInDate, checkOutDate } = filters;
  if (!checkInDate || !checkOutDate) redirect(back);

  const res = await fetchPublicRoom(roomId, filters);
  if (!res.ok) {
    if (res.status === 404 || res.status === 400) notFound();
    return <LoadError message={res.message} href={back} back="Back to the room" />;
  }
  const { room, images, available } = res.data;
  if (!room) notFound();

  const photo = images?.[0] ?? room.thumbnailUrl;
  const capacity = room.capacity ?? 1;
  const price = room.pricePerNight ?? 0;
  const nights = room.nights || nightsBetween(checkInDate, checkOutDate);
  const total = room.totalPrice ?? price * nights;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <Link href={back} className="fy-focus inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to the room
      </Link>

      <div>
        <h1 className="text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.03em]">Confirm your stay</h1>
        <p className="mt-1 text-[14.5px] text-muted-foreground">Review the details, then we will hold the room for you.</p>
      </div>

      {available === false ? (
        <Card className="flex flex-col gap-3">
          <p className="text-[15px] font-semibold text-[var(--fy-amber)]">Sorry, this room is no longer available for those dates.</p>
          <Link href={`${ROOMS_PATH}${stayQuery(filters)}`} className="fy-primary fy-focus inline-flex h-12 w-fit items-center rounded-full px-6 text-[15px] font-medium">
            See rooms that are free
          </Link>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="flex flex-col gap-4">
            <div className="aspect-[16/10] overflow-hidden rounded-[16px] bg-muted">
              {photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photo} alt={`Room ${room.roomNumber ?? ""}`} className="h-full w-full object-cover" />
              ) : (
                <span className="grid h-full w-full place-items-center text-[var(--fy-hatch)]">
                  <BedDouble className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
                </span>
              )}
            </div>
            <div>
              <h2 className="text-[19px] font-semibold tracking-[-0.02em]">Room {room.roomNumber}</h2>
              <p className="text-[13.5px] text-muted-foreground">
                {room.type ? TYPE_LABEL[room.type] : "Room"} &middot; Sleeps up to {capacity}
              </p>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2 text-[14px]">
              <dt className="text-muted-foreground">Check-in</dt>
              <dd className="text-right font-medium">{fmtLongDay(checkInDate)}</dd>
              <dt className="text-muted-foreground">Check-out</dt>
              <dd className="text-right font-medium">{fmtLongDay(checkOutDate)}</dd>
              <dt className="text-muted-foreground">
                {formatMoney(price)} &times; {plural(nights, "night", "nights")}
              </dt>
              <dd className="text-right text-[17px] font-semibold">{formatMoney(total)}</dd>
            </dl>
          </Card>

          <Card className="flex flex-col gap-4">
            <BookPanel roomId={roomId} checkInDate={checkInDate} checkOutDate={checkOutDate} capacity={capacity} defaultGuests={Math.min(filters.guests ?? 1, capacity)} />
            <p className="text-[12.5px] text-muted-foreground">No payment is taken here. We hold your dates, then show you how to pay the deposit by Mobile Money.</p>
          </Card>
        </div>
      )}
    </div>
  );
}