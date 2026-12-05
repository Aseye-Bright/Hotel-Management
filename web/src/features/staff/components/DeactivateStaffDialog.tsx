"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import { deactivateStaff } from "../api/actions";
import { staffName } from "../lib/name";
import type { StaffMember } from "../types";

export default function DeactivateStaffDialog({ member, onClose }: { member: StaffMember; onClose: () => void }) {
  const [state, action, pending] = useActionState(deactivateStaff, null);

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title="Deactivate this account?" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <input type="hidden" name="id" value={member.id ?? ""} />
        <p className="text-[15px] text-muted-foreground">
          <b className="font-semibold text-foreground">{staffName(member)}</b> will no longer be able to sign in. Anything they did before stays in the records.
        </p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Keep account
          </Button>
          <Button type="submit" loading={pending} className="!bg-[var(--fy-rose)] !bg-none">
            Deactivate
          </Button>
        </div>
      </form>
    </Modal>
  );
}