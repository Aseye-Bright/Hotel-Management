"use client";

import { useActionState, useCallback, useState } from "react";
import { resendInvite } from "../api/actions";
import type { StaffMember } from "../types";
import ChangeRoleDialog from "./ChangeRoleDialog";
import DeactivateStaffDialog from "./DeactivateStaffDialog";

const pill = "fy-ghost fy-focus inline-flex h-9 items-center justify-center rounded-full px-4 text-[13.5px] font-medium disabled:cursor-not-allowed disabled:opacity-60";

export default function StaffRowActions({ member }: { member: StaffMember }) {
  const [dialog, setDialog] = useState<"role" | "deactivate" | null>(null);
  const [resent, resend, sending] = useActionState(resendInvite, null);
  const close = useCallback(() => setDialog(null), []);

  return (
    <div className="flex flex-wrap items-center gap-2 md:justify-end">
      {!member.hasPassword ? (
        <form action={resend}>
          <input type="hidden" name="id" value={member.id ?? ""} />
          <button type="submit" disabled={sending} className={pill}>
            {sending ? "Sending..." : "Resend invite"}
          </button>
        </form>
      ) : null}
      <button type="button" onClick={() => setDialog("role")} className={pill}>
        Change role
      </button>
      <button type="button" onClick={() => setDialog("deactivate")} className={`${pill} text-[var(--fy-rose)]`}>
        Deactivate
      </button>
      <p role="status" className={`w-full text-[13px] md:text-right ${resent?.ok ? "text-[var(--fy-600)]" : "text-[var(--fy-rose)]"}`}>
        {resent?.message}
      </p>
      {dialog === "role" ? <ChangeRoleDialog member={member} onClose={close} /> : null}
      {dialog === "deactivate" ? <DeactivateStaffDialog member={member} onClose={close} /> : null}
    </div>
  );
}