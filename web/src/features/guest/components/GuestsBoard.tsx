"use client";

import { useState } from "react";
import { Plus, Users } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import Card from "@/features/shared/components/ui/Card";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import type { Guest, GuestFilters as Filters } from "../types";
import DeleteGuestDialog from "./DeleteGuestDialog";
import GuestFilters from "./GuestFilters";
import GuestFormDialog from "./GuestFormDialog";
import GuestRow from "./GuestRow";
import Pagination from "./Pagination";

type Dialog = { kind: "create" } | { kind: "edit"; guest: Guest } | { kind: "delete"; guest: Guest };

export default function GuestsBoard({
  guests,
  filters,
  pageNumber,
  totalPages,
  totalElements,
  canDelete,
}: {
  guests: Guest[];
  filters: Filters;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
  canDelete: boolean;
}) {
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const close = () => setDialog(null);
  const filtered = Boolean(filters.q);

  return (
    <>
      <ViewHead id="hm-h-guests" title="Guests" sub={`${totalElements} ${totalElements === 1 ? "guest" : "guests"}${filtered ? " match your search" : " on record"}.`}>
        <Button type="button" className="sm:w-auto" onClick={() => setDialog({ kind: "create" })}>
          <Plus className="h-5 w-5" aria-hidden="true" />
          Add guest
        </Button>
      </ViewHead>

      <GuestFilters filters={filters} />

      {guests.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[20px] bg-card px-6 py-14 text-center shadow-[var(--fy-shadow)]">
          <Users className="h-8 w-8 text-[var(--fy-hatch)]" aria-hidden="true" />
          <p className="font-medium">{filtered ? "No guests match that search." : "No guests yet."}</p>
          <p className="text-sm text-muted-foreground">{filtered ? "Check the spelling or search by another field." : "Add a guest when someone books or walks in."}</p>
        </div>
      ) : (
        <Card label="Guests">
          <ul className="divide-y divide-border">
            {guests.map((g) => (
              <GuestRow key={g.id} guest={g} canDelete={canDelete} onEdit={() => setDialog({ kind: "edit", guest: g })} onDelete={() => setDialog({ kind: "delete", guest: g })} />
            ))}
          </ul>
        </Card>
      )}

      <Pagination filters={filters} pageNumber={pageNumber} totalPages={totalPages} />

      {dialog?.kind === "create" ? <GuestFormDialog onClose={close} /> : null}
      {dialog?.kind === "edit" ? <GuestFormDialog key={dialog.guest.id} guest={dialog.guest} onClose={close} /> : null}
      {dialog?.kind === "delete" ? <DeleteGuestDialog key={dialog.guest.id} guest={dialog.guest} onClose={close} /> : null}
    </>
  );
}