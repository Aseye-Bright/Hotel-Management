"use client";

import { useActionState, useEffect } from "react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import Dropdown from "@/features/shared/components/ui/Dropdown";
import { changeStaffRole } from "../api/actions";
import { ROLE_OPTIONS, STAFF_ROLES } from "../lib/constants";
import { staffName } from "../lib/name";
import type { StaffMember } from "../types";

export default function ChangeRoleDialog({ member, onClose }: { member: StaffMember; onClose: () => void }) {
  const [state, action, pending] = useActionState(changeStaffRole, null);

  useEffect(() => {
    if (state?.ok) onClose();
  }, [state, onClose]);

  const current = STAFF_ROLES.find((r) => r === member.role) ?? "RECEPTIONIST";
  return (
    <Modal title="Change role" onClose={onClose}>
      <form action={action} className="grid gap-4">
        <input type="hidden" name="id" value={member.id ?? ""} />
        <p className="text-[15px] text-muted-foreground">
          Choose what <b className="font-semibold text-foreground">{staffName(member)}</b> can do. Administrators also see billing, staff and settings.
        </p>
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <Dropdown label="Role" showLabel variant="field" name="role" defaultValue={current} options={ROLE_OPTIONS} error={state?.errors?.role} />
        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={pending}>
            Save role
          </Button>
        </div>
      </form>
    </Modal>
  );
}