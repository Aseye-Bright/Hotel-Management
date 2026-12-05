"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { DAY_RE, RES_PATH, UUID_RE } from "../lib/constants";
import type { ActionState, ResAction } from "../types";

type Reply = { response: Response; error?: unknown };

/** Anything a reservation change can touch: its pages, the room board and the dashboard. */
function refresh() {
  revalidatePath(RES_PATH);
  revalidatePath(`${RES_PATH}/[id]`, "page");
  revalidatePath("/dashboard/rooms");
  revalidatePath("/dashboard");
}

export async function createReservation(_prev: ActionState, form: FormData): Promise<ActionState> {
  const text = (k: string) => String(form.get(k) ?? "").trim();
  const guestId = text("guestId");
  const roomId = text("roomId");
  const checkInDate = text("checkInDate");
  const checkOutDate = text("checkOutDate");
  const numberOfGuests = Number(text("numberOfGuests"));
  const notes = text("notes");

  if (!UUID_RE.test(guestId)) return { ok: false, message: "Pick a guest for this booking." };
  if (!UUID_RE.test(roomId)) return { ok: false, message: "Pick a room for this booking." };
  if (!DAY_RE.test(checkInDate) || !DAY_RE.test(checkOutDate) || checkOutDate <= checkInDate) {
    return { ok: false, message: "Check-out must be after check-in." };
  }
  if (!Number.isInteger(numberOfGuests) || numberOfGuests < 1 || numberOfGuests > 20) {
    return { ok: false, message: "Enter a whole number of guests from 1 to 20." };
  }

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).POST("/api/v1/reservations", {
      body: { guestId, roomId, checkInDate, checkOutDate, numberOfGuests, notes: notes || undefined },
    });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  const created = out.data?.data;
  if (!out.response.ok || !created) return { ok: false, message: errorMessage(out.error, "We couldn't create this reservation.") };

  refresh();
  redirect(created.id ? `${RES_PATH}/${created.id}` : RES_PATH);
}

export async function runReservationAction(id: string, kind: ResAction): Promise<ActionState> {
  if (!UUID_RE.test(id)) return { ok: false, message: "That reservation could not be found." };
  const { access } = await getTokens();
  const params = { params: { path: { reservationId: id } } };
  let out: Reply;
  try {
    const client = api(access);
    out =
      kind === "check-in"
        ? await client.PATCH("/api/v1/reservations/{reservationId}/check-in", params)
        : kind === "check-out"
          ? await client.PATCH("/api/v1/reservations/{reservationId}/check-out", params)
          : await client.PATCH("/api/v1/reservations/{reservationId}/cancel", params);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) {
    const fallback = kind === "check-in" ? "We couldn't check this guest in." : kind === "check-out" ? "We couldn't check this guest out." : "We couldn't cancel this reservation.";
    return { ok: false, message: errorMessage(out.error, fallback) };
  }
  refresh();
  return { ok: true };
}