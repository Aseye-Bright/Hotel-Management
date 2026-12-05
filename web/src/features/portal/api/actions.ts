"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { DAY_RE, UUID_RE } from "@/features/reservation/lib/constants";
import { PORTAL_PATH, TRIPS_PATH } from "../lib/constants";
import type { ActionState } from "../types";

const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

/** Books the room. The dates are held and the guest is taken to the trip to pay the deposit. */
export async function bookRoom(_prev: ActionState, form: FormData): Promise<ActionState> {
  const roomId = field(form, "roomId");
  const checkInDate = field(form, "checkInDate");
  const checkOutDate = field(form, "checkOutDate");
  const numberOfGuests = Number(field(form, "numberOfGuests"));
  const notes = field(form, "notes");

  if (!UUID_RE.test(roomId)) return { ok: false, message: "That room could not be found." };
  if (!DAY_RE.test(checkInDate) || !DAY_RE.test(checkOutDate) || checkOutDate <= checkInDate) {
    return { ok: false, message: "Check-out must be after check-in. Go back and pick your dates again." };
  }
  if (!Number.isInteger(numberOfGuests) || numberOfGuests < 1 || numberOfGuests > 20) {
    return { ok: false, message: "Choose how many guests are staying." };
  }

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).POST("/api/v1/portal/reservations", {
      body: { roomId, checkInDate, checkOutDate, numberOfGuests, notes: notes || undefined },
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const created = out.data?.data?.reservation;
  if (!out.response.ok || !created) return { ok: false, message: errorMessage(out.error, "We couldn't complete this booking. The room may have just been taken.") };

  revalidatePath(PORTAL_PATH);
  redirect(created.id ? `${TRIPS_PATH}/${created.id}` : PORTAL_PATH);
}

/** The guest tells us they sent the MoMo deposit. Staff confirm it on their side. */
export async function submitPayment(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = field(form, "reservationId");
  const transactionId = field(form, "transactionId");
  const senderNumber = field(form, "senderNumber").replace(/[\s-]/g, "");

  if (!UUID_RE.test(id)) return { ok: false, message: "That reservation could not be found." };
  if (!/^[A-Za-z0-9._-]{4,64}$/.test(transactionId)) return { ok: false, message: "Enter the transaction ID from your MoMo confirmation message." };
  if (!/^\+?\d{9,15}$/.test(senderNumber)) return { ok: false, message: "Enter the phone number you paid from." };

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).POST("/api/v1/portal/reservations/{reservationId}/payments", {
      params: { path: { reservationId: id } },
      body: { transactionId, senderNumber },
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't record your payment details.") };

  revalidatePath(`${TRIPS_PATH}/${id}`);
  revalidatePath(PORTAL_PATH);
  return { ok: true };
}

export async function cancelTrip(id: string): Promise<ActionState> {
  if (!UUID_RE.test(id)) return { ok: false, message: "That reservation could not be found." };
  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).PATCH("/api/v1/portal/reservations/{reservationId}/cancel", { params: { path: { reservationId: id } } });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't cancel this reservation.") };

  revalidatePath(`${TRIPS_PATH}/${id}`);
  revalidatePath(PORTAL_PATH);
  return { ok: true };
}