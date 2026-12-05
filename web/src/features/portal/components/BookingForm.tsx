"use client";

import { useActionState } from "react";
import Button from "@/features/shared/components/ui/Button";
import { bookRoom } from "../api/actions";
import type { ActionState } from "../types";

const field = "fy-focus w-full rounded-xl border-[1.5px] border-border bg-muted px-3 text-[14.5px] text-foreground";
const label = "mb-1.5 block px-1 text-[12.5px] font-medium text-muted-foreground";

export default function BookingForm({
  roomId,
  checkInDate,
  checkOutDate,
  capacity,
  defaultGuests,
}: {
  roomId: string;
  checkInDate: string;
  checkOutDate: string;
  capacity: number;
  defaultGuests: number;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(bookRoom, null);

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="roomId" value={roomId} />
      <input type="hidden" name="checkInDate" value={checkInDate} />
      <input type="hidden" name="checkOutDate" value={checkOutDate} />

      <div>
        <label htmlFor="bk-guests" className={label}>
          Guests
        </label>
        <select id="bk-guests" name="numberOfGuests" defaultValue={String(defaultGuests)} className={`${field} h-12`}>
          {Array.from({ length: Math.max(1, capacity) }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="bk-notes" className={label}>
          Anything we should know? (optional)
        </label>
        <textarea id="bk-notes" name="notes" rows={3} maxLength={500} placeholder="Arrival time, bed preference, accessibility needs..." className={`${field} py-3`} />
      </div>

      {state && !state.ok && state.message ? (
        <p role="alert" className="text-[13.5px] text-[var(--fy-rose)]">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" loading={pending}>
        Confirm and hold dates
      </Button>
    </form>
  );
}