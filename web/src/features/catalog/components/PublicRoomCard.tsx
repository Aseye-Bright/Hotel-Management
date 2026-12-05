import Link from "next/link";
import { BedDouble, Users } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { formatMoney } from "@/features/shared/lib/format";
import { TYPE_LABEL } from "@/features/room/lib/constants";
import { ROOMS_PATH } from "../lib/constants";
import { stayQuery } from "../lib/filters";
import type { PublicRoom, Stay } from "../types";

export default function PublicRoomCard({ room, stay }: { room: PublicRoom; stay: Stay }) {
  const href = `${ROOMS_PATH}/${room.id}${stayQuery(stay)}`;
  const nights = room.nights ?? 0;
  const dated = nights > 0 && room.totalPrice !== undefined;

  return (
    <Card as="article" lift className="flex flex-col !p-3 sm:!p-3.5">
      <Link href={href} aria-label={`View room ${room.roomNumber ?? ""}`} className="fy-focus relative block h-44 overflow-hidden rounded-[14px] bg-muted">
        {room.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={room.thumbnailUrl} alt={`Room ${room.roomNumber ?? ""}`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <span className="grid h-full w-full place-items-center text-[var(--fy-hatch)]">
            <BedDouble className="h-10 w-10" strokeWidth={1.5} aria-hidden="true" />
          </span>
        )}
        {room.type ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-card/90 px-2.5 py-1 text-[11.5px] font-semibold text-foreground">{TYPE_LABEL[room.type]}</span>
        ) : null}
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <h3 className="truncate text-[17px] font-semibold tracking-[-0.02em]">
            <Link href={href} className="fy-focus rounded-md hover:underline">
              Room {room.roomNumber}
            </Link>
          </h3>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[13px] text-muted-foreground">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Sleeps {room.capacity ?? 0}
          </p>
        </div>
        <p className="flex-none text-right text-[15px] font-semibold">
          {formatMoney(room.pricePerNight)}
          <span className="block text-[11.5px] font-medium text-[var(--fy-faint)]">per night</span>
        </p>
      </div>

      {room.description ? <p className="mt-2 line-clamp-2 px-1 text-[13px] text-muted-foreground">{room.description}</p> : null}

      {dated ? (
        <p className="mt-3 rounded-xl bg-[var(--fy-soft)] px-3 py-2 text-[13px] font-medium text-[var(--fy-text)]">
          {formatMoney(room.totalPrice)} for {nights} {nights === 1 ? "night" : "nights"}
        </p>
      ) : null}
    </Card>
  );
}