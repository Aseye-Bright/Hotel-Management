"use client";

import { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import Card from "@/features/shared/components/ui/Card";
import ViewHead from "@/features/shared/components/ui/ViewHead";
import type { Reservation, ResFilters } from "../types";
import NewReservationDialog from "./NewReservationDialog";
import Pagination from "./Pagination";
import ReservationFilters, { ReservationDatesIcon } from "./ReservationFilters";
import ReservationRow from "./ReservationRow";

export default function ReservationsBoard({
  items,
  filters,
  pageNumber,
  totalPages,
  totalElements,
}: {
  items: Reservation[];
  filters: ResFilters;
  pageNumber: number;
  totalPages: number;
  totalElements: number;
}) {
  const [creating, setCreating] = useState(false);
  const filtered = Boolean(filters.status || filters.from || filters.to || filters.guestId || filters.roomId);

  return (
    <>
      <ViewHead id="hm-h-reservations" title="Reservations" sub={`${totalElements} ${totalElements === 1 ? "reservation" : "reservations"}${filtered ? " match your filters" : " in total"}.`}>
        <Button type="button" className="sm:w-auto" onClick={() => setCreating(true)}>
          <Plus className="h-5 w-5" aria-hidden="true" />
          New reservation
        </Button>
        <ReservationDatesIcon filters={filters} />
      </ViewHead>

      <ReservationFilters filters={filters} />

      {items.length === 0 ? (
        <div className="grid place-items-center gap-2 rounded-[20px] bg-card px-6 py-14 text-center shadow-[var(--fy-shadow)]">
          <CalendarDays className="h-8 w-8 text-[var(--fy-hatch)]" aria-hidden="true" />
          <p className="font-medium">{filtered ? "No reservations match those filters." : "No reservations yet."}</p>
          <p className="text-sm text-muted-foreground">{filtered ? "Try a wider date range or another status." : "Create the first booking with New reservation."}</p>
        </div>
      ) : (
        <Card label="Reservations">
          <ul className="divide-y divide-border">
            {items.map((r) => (
              <ReservationRow key={r.id} r={r} />
            ))}
          </ul>
        </Card>
      )}

      <Pagination filters={filters} pageNumber={pageNumber} totalPages={totalPages} />
      {creating ? <NewReservationDialog onClose={() => setCreating(false)} /> : null}
    </>
  );
}