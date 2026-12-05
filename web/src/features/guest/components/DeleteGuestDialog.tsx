"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import { deleteGuest } from "../api/actions";
import type { Guest } from "../types";

export default function DeleteGuestDialog({ guest, onClose }: { guest: Guest; onClose: () => void }) {
  const [state, action, pending] = useActionState(deleteGuest, null);

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  const name = [guest.firstName, guest.lastName].filter(Boolean).join(" ") || "this guest";
  return (
    <Modal title="Delete this guest?" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <input type="hidden" name="id" value={guest.id ?? ""} />
        <p className="text-[15px] text-muted-foreground">
          <b className="font-semibold text-foreground">{name}</b> will be removed from the guest list. Their past reservations keep their record.
        </p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Keep guest
          </Button>
          <Button type="submit" loading={pending} className="!bg-[var(--fy-rose)] !bg-none">
            Delete guest
          </Button>
        </div>
      </form>
    </Modal>
  );
}