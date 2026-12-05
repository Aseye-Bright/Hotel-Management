"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import TextField from "@/features/shared/components/ui/TextField";
import { saveRoom } from "../api/actions";
import { addPhoto } from "../lib/add-photo";
import { ROOM_TYPES, TYPE_LABEL } from "../lib/constants";
import type { Room } from "../types";
import PhotoQueue from "./PhotoQueue";
import RoomModal from "./RoomModal";
import RoomPhotos from "./RoomPhotos";

const inputCls =
  "w-full rounded-xl border-[1.5px] border-border bg-muted px-3.5 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] focus-visible:border-[var(--fy-600)] focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--fy-600)_20%,transparent)] aria-[invalid=true]:border-[var(--fy-rose)]";

export default function RoomFormDialog({ room, onClose }: { room?: Room; onClose: () => void }) {
  const [state, action, pending] = useActionState(saveRoom, null);
  const uid = useId();
  const v = state?.values;
  const err = state?.errors ?? {};

  // New room only: photos picked before the room exists wait here, then upload once it has an id.
  const [queued, setQueued] = useState<File[]>([]);
  const [phase, setPhase] = useState<string>();
  const [issues, setIssues] = useState<string[]>([]);
  const finished = useRef<unknown>(null);

  useEffect(() => {
    if (!state?.ok || finished.current === state) return;
    finished.current = state;
    if (room || !state.id || queued.length === 0) {
      onClose();
      return;
    }
    const roomId = state.id;
    void (async () => {
      const failed: string[] = [];
      for (let i = 0; i < queued.length; i++) {
        setPhase(`Uploading photo ${i + 1} of ${queued.length}...`);
        const r = await addPhoto(roomId, queued[i]);
        if (!r.ok) failed.push(`${queued[i].name}: ${r.message}`);
      }
      setPhase(undefined);
      if (failed.length === 0) onClose();
      else setIssues(failed);
    })();
  }, [state, room, queued, onClose]);

  // The room itself is saved; only some photos failed. Show that instead of the form so it cannot be submitted twice.
  if (issues.length > 0) {
    return (
      <RoomModal title="Room saved" onClose={onClose}>
        <div className="grid gap-4">
          <FormAlert tone="error">{`The room was added, but ${issues.length === 1 ? "a photo" : "some photos"} did not upload (${issues.join(" ")}). You can add them by editing the room.`}</FormAlert>
          <Button type="button" onClick={onClose}>
            Done
          </Button>
        </div>
      </RoomModal>
    );
  }

  const busy = pending || Boolean(phase);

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

        {room?.id ? <RoomPhotos roomId={room.id} /> : <PhotoQueue files={queued} onChange={setQueued} disabled={busy} />}

        {phase ? (
          <p role="status" className="text-[13.5px] text-muted-foreground">
            {phase}
          </p>
        ) : null}

        <div className="mt-1 grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose} disabled={Boolean(phase)}>
            Cancel
          </Button>
          <Button type="submit" loading={busy}>
            {room ? "Save changes" : "Add room"}
          </Button>
        </div>
      </form>
    </RoomModal>
  );
}