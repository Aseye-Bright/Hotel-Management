"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import TextField from "@/features/shared/components/ui/TextField";
import { inviteStaff } from "../api/actions";
import { ROLE_OPTIONS } from "../lib/constants";

export default function InviteStaffDialog({ onClose }: { onClose: () => void }) {
  const [state, action, pending] = useActionState(inviteStaff, null);
  const v = state?.values;
  const err = state?.errors ?? {};

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  return (
    <Modal title="Invite staff" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <p className="text-[15px] text-muted-foreground">They will get an email with a link to set their password.</p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="First name" name="firstName" autoComplete="off" required defaultValue={v?.firstName ?? ""} error={err.firstName} />
          <TextField label="Last name" name="lastName" autoComplete="off" required defaultValue={v?.lastName ?? ""} error={err.lastName} />
        </div>
        <TextField label="Email" name="email" type="email" autoComplete="off" required defaultValue={v?.email ?? ""} error={err.email} />
        <Dropdown label="Role" showLabel variant="field" name="role" defaultValue={v?.role || "RECEPTIONIST"} options={ROLE_OPTIONS} error={err.role} />

        <div className="mt-1 grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={pending}>
            Send invite
          </Button>
        </div>
      </form>
    </Modal>
  );
}