import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowLeft, Users } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { LoadError } from "@/features/shared/components/ui/ListStates";
import { formatMoney } from "@/features/shared/lib/format";
import type { Search } from "@/features/shared/lib/search";
import { TYPE_LABEL } from "@/features/room/lib/constants";
import { fetchPublicRoom } from "../api/queries";
import { getViewer } from "../api/viewer";
import PublicGallery from "../components/PublicGallery";
import StaySearch from "../components/StaySearch";
import { BOOK_PATH, ROOMS_PATH } from "../lib/constants";
import { nightsBetween, parseFilters, stayLabel, stayQuery } from "../lib/filters";

const primary = "fy-primary fy-focus inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-[15px] font-medium transition-[background-color] duration-200";
const ghost = "fy-ghost fy-focus inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-[15px] font-medium transition-colors";

export default async function RoomPublicView({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<Search> }) {
  await connection();
  const { id } = await params;
  const { filters, issue } = parseFilters(await searchParams);
  const res = await fetchPublicRoom(id, filters);

  if (!res.ok) {
    if (res.status === 404 || res.status === 400) notFound();
    return <LoadError message={res.message} href={ROOMS_PATH} back="Back to all rooms" />;
  }
  const { room, images, available } = res.data;
  if (!room) notFound();

  const user = await getViewer();
  const staff = user?.role === "ADMIN" || user?.role === "RECEPTIONIST";

  const photos = images && images.length > 0 ? images : room.thumbnailUrl ? [room.thumbnailUrl] : [];
  const checkIn = filters.checkInDate;
  const checkOut = filters.checkOutDate;
  const dated = Boolean(checkIn && checkOut);
  const free = dated && available !== false;
  const tooMany = Boolean(filters.guests && room.capacity && filters.guests > room.capacity);

  const price = room.pricePerNight ?? 0;
  const nights = dated ? room.nights || nightsBetween(checkIn as string, checkOut as string) : 0;
  const total = room.totalPrice ?? price * nights;

  return (
    <div className="flex flex-col gap-5">
      <Link href={`${ROOMS_PATH}${stayQuery(filters)}`} className="fy-focus inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All rooms
      </Link>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <PublicGallery images={photos} alt={`Room ${room.roomNumber ?? ""}`} />
          <div className="px-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[clamp(26px,4vw,34px)] font-semibold tracking-[-0.03em]">Room {room.roomNumber}</h1>
              {room.type ? <span className="rounded-full bg-[var(--fy-soft)] px-2.5 py-1 text-[12px] font-semibold text-[var(--fy-text)]">{TYPE_LABEL[room.type]}</span> : null}
            </div>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] text-muted-foreground">
              <Users className="h-4 w-4" aria-hidden="true" />
              Sleeps up to {room.capacity ?? 0}
            </p>
            {room.description ? <p className="mt-4 whitespace-pre-line text-[15px] text-muted-foreground">{room.description}</p> : null}
          </div>
        </div>

        <aside className="lg:sticky lg:top-5 lg:self-start">
          <Card className="flex flex-col gap-4">
            <p className="text-[28px] font-semibold tracking-[-0.03em]">
              {formatMoney(price)}
              <span className="ml-1.5 text-[13px] font-medium text-muted-foreground">per night</span>
            </p>

            <StaySearch values={filters} action={`${ROOMS_PATH}/${id}`} variant="stack" cta="Check availability" issue={issue} />

            {dated ? (
              free ? (
                <div className="rounded-2xl bg-[var(--fy-soft)] p-3.5 text-[var(--fy-text)]">
                  <p className="text-[13.5px] font-semibold">Available {stayLabel(checkIn as string, checkOut as string)}</p>
                  <p className="mt-1.5 flex items-center justify-between text-[13.5px]">
                    <span>
                      {formatMoney(price)} &times; {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                    <span className="text-[17px] font-semibold">{formatMoney(total)}</span>
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-[var(--fy-amber-bg)] p-3.5 text-[var(--fy-amber)]">
                  <p className="text-[13.5px] font-semibold">Not available for those dates.</p>
                  <Link href={`${ROOMS_PATH}${stayQuery(filters)}`} className="fy-focus mt-1 inline-block rounded-md text-[13.5px] font-medium underline">
                    See rooms that are free
                  </Link>
                </div>
              )
            ) : (
              <p className="text-[13.5px] text-muted-foreground">Choose your dates to see availability and the total price.</p>
            )}

            {tooMany ? (
              <p role="status" className="rounded-2xl bg-[var(--fy-amber-bg)] p-3.5 text-[13.5px] font-medium text-[var(--fy-amber)]">
                This room sleeps up to {room.capacity} guests.
              </p>
            ) : null}

            {free && !tooMany ? (
              staff ? (
                <Link href="/dashboard/reservations" className={ghost}>
                  Open reservations
                </Link>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href={`${BOOK_PATH}/${id}${stayQuery(filters)}`} className={primary}>
                    Reserve this room
                  </Link>
                  {!user ? <p className="px-1 text-center text-[12.5px] text-muted-foreground">You will sign in or create an account first, then come straight back to your booking.</p> : null}
                </div>
              )
            ) : null}
          </Card>
        </aside>
      </div>
    </div>
  );
}