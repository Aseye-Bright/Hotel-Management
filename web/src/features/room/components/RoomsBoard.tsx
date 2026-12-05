"use client";

import { useState } from "react";
import { BedDouble, Plus } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import type { Room, RoomFilters as Filters } from "../types";
import DeleteRoomDialog from "./DeleteRoomDialog";
import Pagination from "./Pagination";
import RoomCard from "./RoomCard";
import RoomFilters from "./RoomFilters";
import RoomFormDialog from "./RoomFormDialog";

type Dialog = { kind: "create" } | { kind: "edit"; room: Room } | { kind: "delete"; room: Room };

export default function RoomsBoard({
  rooms,
  filters,
  pageNumber,
  totalPages,
  totalElements,
  canManage,
}: {
  rooms: Room[];
  filters: Filters;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
  canManage: boolean;
}) {
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const close = () => setDialog(null);
  const filtered = Boolean(filters.q || filters.type || filters.status);

  return (
    <>
      <ViewHead id="hm-h-rooms" title="Rooms" sub={`${totalElements} ${totalElements === 1 ? "room" : "rooms"}${filtered ? " match your filters" : " in the hotel"}.`}>
        {canManage ? (
          <Button type="button" className="sm:w-auto" onClick={() => setDialog({ kind: "create" })}>
            <Plus className="h-5 w-5" aria-hidden="true" />
            Add room
          </Button>
        ) : null}
      </ViewHead>

      <RoomFilters filters={filters} />

      {rooms.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[20px] bg-card px-6 py-14 text-center shadow-[var(--fy-shadow)]">
          <BedDouble className="h-8 w-8 text-[var(--fy-hatch)]" aria-hidden="true" />
          <p className="font-medium">{filtered ? "No rooms match those filters." : "No rooms yet."}</p>
          <p className="text-sm text-muted-foreground">{filtered ? "Try a different search or clear a filter." : canManage ? "Add your first room to get started." : "An administrator can add rooms."}</p>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
          {rooms.map((r) => (
            <li key={r.id} className="flex min-w-0 [&>*]:flex-1">
              <RoomCard room={r} canManage={canManage} onEdit={() => setDialog({ kind: "edit", room: r })} onDelete={() => setDialog({ kind: "delete", room: r })} />
            </li>
          ))}
        </ul>
      )}

      <Pagination filters={filters} pageNumber={pageNumber} totalPages={totalPages} />

      {dialog?.kind === "create" ? <RoomFormDialog onClose={close} /> : null}
      {dialog?.kind === "edit" ? <RoomFormDialog key={dialog.room.id} room={dialog.room} onClose={close} /> : null}
      {dialog?.kind === "delete" ? <DeleteRoomDialog key={dialog.room.id} room={dialog.room} onClose={close} /> : null}
    </>
  );
}