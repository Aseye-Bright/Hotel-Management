"use client";

import { useActionState, useState, useTransition } from "react";
import { Check, Search } from "lucide-react";
import Button from "@/features/shared/components/ui/Button";
import FormAlert from "@/features/shared/components/ui/FormAlert";
import Modal from "@/features/shared/components/ui/Modal";
import TextField from "@/features/shared/components/ui/TextField";
import { formatMoney } from "@/features/shared/lib/format";
import { createReservation } from "../api/actions";
import { findGuests, findRooms } from "../api/lookups";
import { addDays, todayLocal } from "../lib/dates";
import type { AvailableRoom, GuestHit } from "../types";

const pick = (on: boolean) =>
  `fy-focus flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[14.5px] transition-colors ${
    on ? "bg-[var(--fy-soft)] shadow-[inset_0_0_0_2px_var(--fy-600)]" : "bg-muted hover:bg-[var(--fy-soft)]"
  }`;

export default function NewReservationDialog({ onClose }: { onClose: () => void }) {
  const [today] = useState(todayLocal);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(() => addDays(today, 1));
  const [party, setParty] = useState("1");
  const [notes, setNotes] = useState("");

  const [rooms, setRooms] = useState<AvailableRoom[] | null>(null);
  const [roomId, setRoomId] = useState("");
  const [roomErr, setRoomErr] = useState<string>();
  const [finding, startFind] = useTransition();

  const [gq, setGq] = useState("");
  const [hits, setHits] = useState<GuestHit[] | null>(null);
  const [guest, setGuest] = useState<GuestHit | null>(null);
  const [guestErr, setGuestErr] = useState<string>();
  const [searching, startSearch] = useTransition();

  const [state, action, saving] = useActionState(createReservation, null);

  const stayChanged = () => {
    setRooms(null);
    setRoomId("");
    setRoomErr(undefined);
  };
  const nights = Math.max(0, Math.round((new Date(`${checkOut}T12:00:00`).getTime() - new Date(`${checkIn}T12:00:00`).getTime()) / 86_400_000));

  const find = () =>
    startFind(async () => {
      setRoomErr(undefined);
      const r = await findRooms({ checkIn, checkOut, guests: Number(party) });
      if (!r.ok) return setRoomErr(r.message);
      setRooms(r.items);
      setRoomId("");
    });

  const search = () =>
    startSearch(async () => {
      setGuestErr(undefined);
      const r = await findGuests(gq);
      if (!r.ok) return setGuestErr(r.message);
      setHits(r.items);
    });

  return (
    <Modal title="New reservation" size="lg" onClose={onClose}>
      <form action={action} className="grid gap-5">
        {state?.message ? <FormAlert tone="error">{state.message}</FormAlert> : null}
        <input type="hidden" name="roomId" value={roomId} />
        <input type="hidden" name="guestId" value={guest?.id ?? ""} />

        <fieldset className="grid gap-3">
          <legend className="mb-1 text-[15px] font-semibold">1. Dates and party</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <TextField label="Check-in" name="checkInDate" type="date" min={today} required value={checkIn} onChange={(e) => { setCheckIn(e.target.value); stayChanged(); }} />
            <TextField label="Check-out" name="checkOutDate" type="date" min={addDays(checkIn || today, 1)} required value={checkOut} onChange={(e) => { setCheckOut(e.target.value); stayChanged(); }} />
            <TextField label="Guests" name="numberOfGuests" type="number" inputMode="numeric" min={1} max={20} step={1} required value={party} onChange={(e) => { setParty(e.target.value); stayChanged(); }} />
          </div>
          <Button type="button" variant="ghost" loading={finding} onClick={find} className="sm:w-auto sm:justify-self-start">
            Find free rooms{nights > 0 ? ` for ${nights} ${nights === 1 ? "night" : "nights"}` : ""}
          </Button>
          {roomErr ? <FormAlert tone="error">{roomErr}</FormAlert> : null}
        </fieldset>

        {rooms ? (
          <fieldset className="grid gap-2">
            <legend className="mb-1 text-[15px] font-semibold">2. Pick a room</legend>
            {rooms.length === 0 ? (
              <p className="rounded-xl bg-muted px-3.5 py-3 text-[14px] text-muted-foreground">No rooms are free for those dates. Try other dates or fewer guests.</p>
            ) : (
              <div className="grid max-h-[220px] gap-1.5 overflow-y-auto pr-1">
                {rooms.map((r) => (
                  <button key={r.id} type="button" aria-pressed={roomId === r.id} onClick={() => setRoomId(r.id ?? "")} className={pick(roomId === r.id)}>
                    <span>
                      <b className="font-semibold">Room {r.roomNumber}</b>
                      <span className="text-muted-foreground"> · {r.type?.toLowerCase()} · up to {r.capacity}</span>
                    </span>
                    <span className="flex items-center gap-2 font-semibold">
                      {formatMoney((r.pricePerNight ?? 0) * nights)}
                      {roomId === r.id ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </fieldset>
        ) : null}

        {roomId ? (
          <fieldset className="grid gap-2.5">
            <legend className="mb-1 text-[15px] font-semibold">3. Who is staying?</legend>
            <div className="flex gap-2">
              <div className="relative min-w-0 flex-1">
                <label htmlFor="res-guest-q" className="sr-only">
                  Search guests by name or phone
                </label>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[17px] w-[17px] -translate-y-1/2" aria-hidden="true" />
                <input
                  id="res-guest-q"
                  type="search"
                  autoComplete="off"
                  maxLength={40}
                  value={gq}
                  placeholder="Name or phone number"
                  onChange={(e) => setGq(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      search();
                    }
                  }}
                  className="fy-focus h-11 w-full rounded-xl border-[1.5px] border-border bg-muted pl-10 pr-3 text-[15px] outline-none"
                />
              </div>
              <button type="button" onClick={search} disabled={searching} className="fy-ghost fy-focus h-11 flex-none rounded-full px-5 text-[14.5px] font-medium disabled:opacity-60">
                {searching ? "Searching…" : "Search"}
              </button>
            </div>
            {guestErr ? <p className="text-[13px] text-[var(--fy-rose)]">{guestErr}</p> : null}
            {hits ? (
              hits.length === 0 ? (
                <p className="rounded-xl bg-muted px-3.5 py-3 text-[14px] text-muted-foreground">
                  No guest found. Add them on the{" "}
                  <a href="/dashboard/guests" target="_blank" rel="noreferrer" className="font-medium text-foreground underline">
                    Guests page
                  </a>{" "}
                  first, then search again.
                </p>
              ) : (
                <div className="grid gap-1.5">
                  {hits.map((g) => (
                    <button key={g.id} type="button" aria-pressed={guest?.id === g.id} onClick={() => setGuest(g)} className={pick(guest?.id === g.id)}>
                      <span>
                        <b className="font-semibold">{[g.firstName, g.lastName].filter(Boolean).join(" ")}</b>
                        <span className="text-muted-foreground"> · {g.phone}</span>
                      </span>
                      {guest?.id === g.id ? <Check className="h-4 w-4" aria-hidden="true" /> : null}
                    </button>
                  ))}
                </div>
              )
            ) : null}
            <div className="grid gap-1.5">
              <label htmlFor="res-notes" className="text-[13.5px] font-medium text-muted-foreground">
                Notes (optional)
              </label>
              <textarea id="res-notes" name="notes" rows={2} maxLength={500} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full resize-none rounded-xl border-[1.5px] border-border bg-muted px-3.5 py-3 text-[15px] leading-[1.5] outline-none focus-visible:border-[var(--fy-600)]" />
            </div>
          </fieldset>
        ) : null}

        <div className="grid grid-cols-2 gap-2.5">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving} disabled={!roomId || !guest}>
            Create reservation
          </Button>
        </div>
      </form>
    </Modal>
  );
}