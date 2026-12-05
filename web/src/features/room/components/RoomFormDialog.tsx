"use client";

import { useActionState, useEffect, useId } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { saveRoom } from "../api/actions";
import { ROOM_TYPES, TYPE_LABEL } from "../lib/constants";
import type { Room } from "../types";
import RoomModal from "./RoomModal";

const inputCls =
  "w-full rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fy-600)_20%,transparent)] aria-[invalid=true]:border-[var(--fy-rose)]";

export default function RoomFormDialog({ room, onClose }: { room?: Room; onClose: () => void }) {
  const [state, action, pending] = useActionState(saveRoom, null);
  const uid = useId();
  const v = state?.values;
  const err = state?.errors ?? {};

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <RoomModal title={room ? `Edit room ${room.roomNumber ?? ""}` : "Add a room"} onClose={onClose}>
      <form action={action} className="grid gap-4">
        {room?.id ? <input type="hidden" name="id" value={room.id} /> : null}
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

        <TextField label="Room number" name="roomNumber" required maxLength={10} defaultValue={v?.roomNumber ?? room?.roomNumber ?? ""} error={err.roomNumber} />

        <div className="grid gap-1.5">
          <label htmlFor={`${uid}-type`} className="text-[13.5px] font-medium text-muted-foreground">
            Room type
          </label>
          <select id={`${uid}-type`} name="type" required defaultValue={v?.type ?? room?.type ?? "SINGLE"} aria-invalid={err.type ? true : undefined} className={`${inputCls} h-12`}>
            {ROOM_TYPES.map((t) => (
              <option key={t} value={t}>
                {TYPE_LABEL[t]}
              </option>
            ))}
          </select>
          {err.type ? <p className="text-[13px] text-[var(--fy-rose)]">{err.type}</p> : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Price per night" name="pricePerNight" type="number" inputMode="decimal" min={0} step="0.01" required defaultValue={v?.pricePerNight ?? (room?.pricePerNight ?? "").toString()} error={err.pricePerNight} />
          <TextField label="Capacity (guests)" name="capacity" type="number" inputMode="numeric" min={1} max={20} step={1} required defaultValue={v?.capacity ?? (room?.capacity ?? "").toString()} error={err.capacity} />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor={`${uid}-desc`} className="text-[13.5px] font-medium text-muted-foreground">
            Description (optional)
          </label>
          <textarea id={`${uid}-desc`} name="description" rows={3} maxLength={500} defaultValue={v?.description ?? room?.description ?? ""} className={`${inputCls} resize-none py-3 leading-[1.5]`} />
        </div>

        <div className="mt-1 grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={pending}>
            {room ? "Save changes" : "Add room"}
          </Button>
        </div>
      </form>
    </RoomModal>
  );
}