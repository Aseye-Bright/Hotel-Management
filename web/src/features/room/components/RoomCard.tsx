"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { BedDouble, CalendarDays, Pencil, Trash2, Users } from "lucide-react";
import Card from "@/features/shared/components/ui/Card";
import { formatMoney } from "@/features/shared/lib/format";
import { changeRoomStatus } from "../api/actions";
import { ROOMS_PATH, SETTABLE_STATUSES, STATUS_LABEL, STATUS_TONE, TYPE_LABEL } from "../lib/constants";
import { RES_PATH } from "@/features/reservation/lib/constants";
import { toQuery } from "@/features/reservation/lib/filters";
import type { Room, RoomStatus } from "../types";

export default function RoomCard({ room, canManage, onEdit, onDelete }: { room: Room; canManage: boolean; onEdit: () => void; onDelete: () => void }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  const status: RoomStatus = room.status ?? "AVAILABLE";
  const locked = status === "OCCUPIED";
  const href = `${ROOMS_PATH}/${room.id}`;

  const onStatus = (next: RoomStatus) => {
    if (!room.id) return;
    setError(undefined);
    start(async () => {
      const r = await changeRoomStatus(room.id as string, next);
      if (r && !r.ok) setError(r.message);
    });
  };

  return (
    <Card as="article" lift className="flex flex-col !p-3 sm:!p-3.5">
      <Link href={href} aria-label={`View room ${room.roomNumber ?? ""}`} className="fy-focus relative block h-36 overflow-hidden rounded-[14px] bg-muted">
        {room.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={room.thumbnailUrl} alt={`Room ${room.roomNumber ?? ""}`} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <span className="grid h-full w-full place-items-center text-[var(--fy-hatch)]">
            <BedDouble className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
          </span>
        )}
        <span className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${STATUS_TONE[status]}`}>{STATUS_LABEL[status]}</span>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <h3 className="truncate text-[17px] font-semibold tracking-[-0.02em]">
            <Link href={href} className="fy-focus rounded-md hover:underline">
              Room {room.roomNumber}
            </Link>
          </h3>
          <p className="text-[13px] text-muted-foreground">
            {room.type ? TYPE_LABEL[room.type] : "Room"} ·{" "}
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {room.capacity ?? 0}
            </span>
          </p>
        </div>
        <p className="flex-none text-right text-[15px] font-semibold">
          {formatMoney(room.pricePerNight)}
          <span className="block text-[11.5px] font-medium text-[var(--fy-faint)]">per night</span>
        </p>
      </div>

      {room.description ? <p className="mt-2 line-clamp-2 px-1 text-[13px] text-muted-foreground">{room.description}</p> : null}

      <div className="mt-auto flex items-center gap-2 px-1 pt-3">
        <label className="sr-only" htmlFor={`st-${room.id}`}>
          Status for room {room.roomNumber}
        </label>
        {locked ? (
          <span className="h-10 flex-1 rounded-xl bg-muted px-3 text-[13.5px] leading-10 text-muted-foreground">In use by a guest</span>
        ) : (
          <select
            id={`st-${room.id}`}
            value={status}
            disabled={pending}
            onChange={(e) => onStatus(e.target.value as RoomStatus)}
            className="fy-focus h-10 min-w-0 flex-1 rounded-xl border-[1.5px] border-border bg-muted px-3 text-[13.5px] text-foreground disabled:opacity-60"
          >
            {SETTABLE_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        )}
        {room.id ? (
          <Link
            href={`${RES_PATH}${toQuery({ roomId: room.id })}`}
            aria-label={`View reservations for room ${room.roomNumber}`}
            title="View reservations"
            className="fy-focus grid h-10 w-10 flex-none place-items-center rounded-full bg-muted text-muted-foreground hover:bg-[var(--fy-soft)] hover:text-foreground"
          >
            <CalendarDays className="h-[17px] w-[17px]" aria-hidden="true" />
          </Link>
        ) : null}
        {canManage ? (
          <>
            <button type="button" onClick={onEdit} aria-label={`Edit room ${room.roomNumber}`} className="fy-focus grid h-10 w-10 flex-none place-items-center rounded-full bg-muted text-muted-foreground hover:bg-[var(--fy-soft)] hover:text-foreground">
              <Pencil className="h-[17px] w-[17px]" />
            </button>
            <button type="button" onClick={onDelete} aria-label={`Delete room ${room.roomNumber}`} className="fy-focus grid h-10 w-10 flex-none place-items-center rounded-full bg-muted text-muted-foreground hover:bg-[var(--fy-rose-bg)] hover:text-[var(--fy-rose)]">
              <Trash2 className="h-[17px] w-[17px]" />
            </button>
          </>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="mt-2 px-1 text-[12.5px] text-[var(--fy-rose)]">
          {error}
        </p>
      ) : null}
    </Card>
  );
}