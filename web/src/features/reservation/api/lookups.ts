"use server";

import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { DAY_RE } from "../lib/constants";
import type { AvailableRoom, GuestHit } from "../types";

type Found<T> = { ok: true; items: T[] } | { ok: false; message: string };

/** Rooms that are free for the whole stay and big enough for the party. */
export async function findRooms(stay: { checkIn: string; checkOut: string; guests: number }): Promise<Found<AvailableRoom>> {
  if (!DAY_RE.test(stay.checkIn) || !DAY_RE.test(stay.checkOut) || stay.checkOut <= stay.checkIn) {
    return { ok: false, message: "Check-out must be after check-in." };
  }
  if (!Number.isInteger(stay.guests) || stay.guests < 1 || stay.guests > 20) {
    return { ok: false, message: "Enter a whole number of guests from 1 to 20." };
  }
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/reservations/available-rooms", {
      params: { query: { checkInDate: stay.checkIn, checkOutDate: stay.checkOut, minCapacity: stay.guests, size: 50 } },
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const page = out.data?.data;
  if (!out.response.ok || !page) return { ok: false, message: errorMessage(out.error, "We couldn't check room availability.") };
  return { ok: true, items: page.content ?? [] };
}

/** Looks a guest up by phone when the text looks like a number, otherwise by name. */
export async function findGuests(text: string): Promise<Found<GuestHit>> {
  const q = text.trim().slice(0, 40);
  if (q.length < 2) return { ok: false, message: "Type at least 2 characters." };
  const byPhone = /^\+?[0-9][0-9\s-]*$/.test(q);
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/guests", {
      params: { query: { size: 6, ...(byPhone ? { phone: q } : { name: q }) } },
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const page = out.data?.data;
  if (!out.response.ok || !page) return { ok: false, message: errorMessage(out.error, "We couldn't search guests.") };
  return { ok: true, items: page.content ?? [] };
}