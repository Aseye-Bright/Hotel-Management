"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import { deleteRoom } from "../api/actions";
import type { Room } from "../types";
import RoomModal from "./RoomModal";

export default function DeleteRoomDialog({ room, onClose }: { room: Room; onClose: () => void }) {
  const [state, action, pending] = useActionState(deleteRoom, null);

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <RoomModal title="Delete this room?" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <input type="hidden" name="id" value={room.id ?? ""} />
        <p className="text-[15px] text-muted-foreground">
          Room <b className="font-semibold text-foreground">{room.roomNumber}</b> will be removed from the list. Existing reservations keep their record.
        </p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Keep room
          </Button>
          <Button type="submit" loading={pending} className="!bg-[var(--fy-rose)] !bg-none">
            Delete room
          </Button>
        </div>
      </form>
    </RoomModal>
  );
}