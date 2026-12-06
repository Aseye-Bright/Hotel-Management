import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PAGE_SIZE } from "../lib/constants";
import type { Reservation, ReservationPage, ResFilters, Result } from "../types";

export async function fetchReservations(f: ResFilters): Promise<Result<ReservationPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/reservations", {
      params: { query: { page: f.page, size: PAGE_SIZE, status: f.status, fromDate: f.from, toDate: f.to, guestId: f.guestId, guestName: f.guestName, roomId: f.roomId } },
    });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  // The session is gone or rejected: clear it and sign in again.
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load the reservations.") };
  }
  return { ok: true, data: body };
}

export async function fetchReservation(id: string): Promise<Result<Reservation>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/reservations/{reservationId}", { params: { path: { reservationId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) {
    return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this reservation.") };
  }
  return { ok: true, data: body };
}