"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { GUESTS_PATH, ID_TYPES } from "../lib/constants";
import type { ActionState, FieldErrors, FieldName } from "../types";

type Reply = { response: Response; error?: unknown };

async function send(run: (token?: string) => Promise<Reply>, fallback: string): Promise<ActionState> {
  const { access } = await getTokens();
  let out: Reply;
  try {
    out = await run(access);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, fallback) };
  revalidatePath(GUESTS_PATH);
  return { ok: true };
}

/** Creates a guest, or updates one when the form carries an `id`. */
export async function saveGuest(_prev: ActionState, form: FormData): Promise<ActionState> {
  const text = (k: FieldName | "id") => String(form.get(k) ?? "").trim();
  const id = text("id");
  const firstName = text("firstName");
  const lastName = text("lastName");
  const phone = text("phone");
  const email = text("email");
  const idNumber = text("idNumber");
  const idType = ID_TYPES.find((t) => t === form.get("idType"));

  const values = { firstName, lastName, phone, email, idNumber, idType: idType ?? "" };
  const errors: FieldErrors = {};
  if (!firstName) errors.firstName = "Enter the first name.";
  if (!lastName) errors.lastName = "Enter the last name.";
  if (!/^\+?[0-9][0-9\s()-]{5,19}$/.test(phone)) errors.phone = "Enter a valid phone number.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (!idType) errors.idType = "Pick an ID type.";
  if (!idNumber) errors.idNumber = "Enter the ID number.";
  if (!idType || Object.keys(errors).length > 0) return { ok: false, errors, values };

  const body = { firstName, lastName, phone, email: email || undefined, idType, idNumber };
  const result = id
    ? await send((token) => api(token).PUT("/api/v1/guests/{guestId}", { params: { path: { guestId: id } }, body }), "We couldn't save this guest.")
    : await send((token) => api(token).POST("/api/v1/guests", { body }), "We couldn't add this guest.");
  return result?.ok ? result : { ...result, ok: false, values };
}

export async function deleteGuest(_prev: ActionState, form: FormData): Promise<ActionState> {
  const id = String(form.get("id") ?? "");
  if (!id) return { ok: false, message: "That guest could not be found." };
  return send((token) => api(token).DELETE("/api/v1/guests/{guestId}", { params: { path: { guestId: id } } }), "We couldn't delete this guest.");
}