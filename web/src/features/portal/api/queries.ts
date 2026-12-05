import "server-only";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { TRIPS_PAGE_SIZE } from "../lib/constants";
import type { Booking, Payment, ReservationPage, Result } from "../types";

export async function fetchTrips(page: number): Promise<Result<ReservationPage>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/portal/reservations", { params: { query: { page, size: TRIPS_PAGE_SIZE } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load your trips.") };
  return { ok: true, data: body };
}

export async function fetchTrip(id: string): Promise<Result<Booking>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/portal/reservations/{reservationId}", { params: { path: { reservationId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load this reservation.") };
  return { ok: true, data: body };
}

export async function fetchTripPayments(id: string): Promise<Result<Payment[]>> {
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).GET("/api/v1/portal/reservations/{reservationId}/payments", { params: { path: { reservationId: id } } });
  } catch {
    return { ok: false, status: 0, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const body = out.data?.data;
  if (!out.response.ok || !body) return { ok: false, status: out.response.status, message: errorMessage(out.error, "We couldn't load your payments.") };
  return { ok: true, data: body };
}