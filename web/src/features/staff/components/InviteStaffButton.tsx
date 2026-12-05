"use client";

import { useCallback, useState } from "react";
import { UserPlus } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import InviteStaffDialog from "./InviteStaffDialog";

export default function InviteStaffButton() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <Button type="button" onClick={() => setOpen(true)}>
        <UserPlus className="h-[18px] w-[18px]" aria-hidden="true" />
        Invite staff
      </Button>
      {open ? <InviteStaffDialog onClose={close} /> : null}
    </>
  );
}