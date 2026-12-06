"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { PORTAL_PATH } from "../lib/constants";
import { ID_TYPES } from "../lib/profile";
import type { ActionState } from "../types";

const field = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function saveProfile(_prev: ActionState, form: FormData): Promise<ActionState> {
  const firstName = field(form, "firstName");
  const lastName = field(form, "lastName");
  const phone = field(form, "phone").replace(/[\s-]/g, "");
  const idType = ID_TYPES.find((t) => t.value === field(form, "idType"))?.value;
  const idNumber = field(form, "idNumber");

  if (!firstName || !lastName) return { ok: false, message: "Enter your first and last name." };
  if (!/^\+?\d{9,15}$/.test(phone)) return { ok: false, message: "Enter a valid phone number, for example 024 000 0000." };
  if (!idType) return { ok: false, message: "Choose the type of ID you will bring." };
  if (idNumber.length < 3 || idNumber.length > 40) return { ok: false, message: "Enter your ID number." };

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).PUT("/api/v1/portal/profile", { body: { firstName, lastName, phone, idType, idNumber } });
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't save your profile.") };

  // Re-renders the booking page too, which then swaps this form for the booking form.
  revalidatePath(PORTAL_PATH, "layout");
  return { ok: true, message: "Your profile is saved." };
}