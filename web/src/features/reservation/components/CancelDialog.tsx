"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import { runReservationAction } from "../api/actions";
import type { ActionState } from "../types";

export default function CancelDialog({ id, label, onClose }: { id: string; label: string; onClose: () => void }) {
  const [state, action, pending] = useActionState(async (): Promise<ActionState> => runReservationAction(id, "cancel"), null);

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title="Cancel this reservation?" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <p className="text-[15px] text-muted-foreground">
          <b className="font-semibold text-foreground">{label}</b> will be cancelled and the room freed for those dates. This can&apos;t be undone.
        </p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Keep it
          </Button>
          <Button type="submit" loading={pending} className="!bg-[var(--fy-rose)] !bg-none">
            Cancel reservation
          </Button>
        </div>
      </form>
    </Modal>
  );
}