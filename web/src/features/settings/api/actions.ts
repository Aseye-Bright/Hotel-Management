"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { getUser } from "@/features/auth/lib/user";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { NETWORKS, SETTINGS_PATH } from "../lib/constants";
import type { ActionState, FieldErrors, FieldName } from "../types";

const wholeNumber = (s: string) => (/^\d{1,9}$/.test(s) ? Number(s) : NaN);

export async function saveSettings(_prev: ActionState, form: FormData): Promise<ActionState> {
  const text = (k: FieldName) => String(form.get(k) ?? "").trim();
  const momoNumber = text("momoNumber");
  const momoAccountName = text("momoAccountName");
  const momoNetwork = NETWORKS.find((n) => n === form.get("momoNetwork"));
  const depositRaw = text("depositPercent");
  const holdRaw = text("holdMinutes");
  const cancelRaw = text("freeCancellationHours");
  const depositPercent = wholeNumber(depositRaw);
  const holdMinutes = wholeNumber(holdRaw);
  const freeCancellationHours = wholeNumber(cancelRaw);

  const values = { momoNumber, momoAccountName, momoNetwork: momoNetwork ?? "", depositPercent: depositRaw, holdMinutes: holdRaw, freeCancellationHours: cancelRaw };
  const errors: FieldErrors = {};
  if (!/^\+?[0-9][0-9\s()-]{5,19}$/.test(momoNumber)) errors.momoNumber = "Enter a valid MoMo number.";
  if (!momoAccountName) errors.momoAccountName = "Enter the account name.";
  if (!momoNetwork) errors.momoNetwork = "Pick a network.";
  if (!(depositPercent >= 0 && depositPercent <= 100)) errors.depositPercent = "Enter a whole number from 0 to 100.";
  if (!(holdMinutes >= 1)) errors.holdMinutes = "Enter a whole number of minutes, 1 or more.";
  if (!(freeCancellationHours >= 0)) errors.freeCancellationHours = "Enter a whole number of hours, 0 or more.";
  if (!momoNetwork || Object.keys(errors).length > 0) return { ok: false, errors, values };

  const user = await getUser();
  if (user?.role !== "ADMIN") return { ok: false, message: "Only administrators can change settings.", values };

  const { access } = await getTokens();
  let out;
  try {
    out = await api(access).PUT("/api/v1/settings", { body: { momoNumber, momoAccountName, momoNetwork, depositPercent, holdMinutes, freeCancellationHours } });
  } catch {
    return { ok: false, message: NETWORK_ERROR, values };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, "We couldn't save the settings."), values };

  revalidatePath(SETTINGS_PATH);
  return { ok: true, message: "Settings saved.", values };
}