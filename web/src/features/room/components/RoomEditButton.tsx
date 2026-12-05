"use client";

import { useCallback, useState } from "react";
import { Pencil } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import type { Room } from "../types";
import RoomFormDialog from "./RoomFormDialog";

export default function RoomEditButton({ room }: { room: Room }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <Button type="button" className="sm:w-auto" onClick={() => setOpen(true)}>
        <Pencil className="h-[18px] w-[18px]" aria-hidden="true" />
        Edit room
      </Button>
      {open ? <RoomFormDialog room={room} onClose={close} /> : null}
    </>
  );
}