"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { MIN_PASSWORD, SETTINGS_PATH } from "../lib/constants";
import type { ActionState, FieldErrors } from "../types";

type Reply = { response: Response; error?: unknown };

async function send(run: (token?: string) => Promise<Reply>, fallback: string, done?: string): Promise<ActionState> {
  const { access } = await getTokens();
  let out: Reply;
  try {
    out = await run(access);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
  if (out.response.status === 401) redirect("/logout");
  if (!out.response.ok) return { ok: false, message: errorMessage(out.error, fallback) };
  revalidatePath(SETTINGS_PATH);
  revalidatePath("/portal/account");
  return { ok: true, message: done };
}

const field = (form: FormData, k: string) => String(form.get(k) ?? "").trim();

/** Emails a code to the signed-in user so they can set a first password. */
export async function requestPasswordCode(): Promise<ActionState> {
  return send((token) => api(token).POST("/api/v1/users/me/setup-password-request"), "We couldn't send the code.", "We sent a code to your email.");
}

export async function setPassword(_prev: ActionState, form: FormData): Promise<ActionState> {
  const otp = field(form, "otp");
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const errors: FieldErrors = {};
  if (!otp) errors.otp = "Enter the code from your email.";
  if (password.length < MIN_PASSWORD) errors.password = `Use at least ${MIN_PASSWORD} characters.`;
  if (confirm !== password) errors.confirm = "The passwords do not match.";
  if (Object.keys(errors).length > 0) return { ok: false, errors, values: { otp } };

  const result = await send((token) => api(token).POST("/api/v1/users/me/setup-password", { body: { password, otp } }), "We couldn't save your password.", "Password saved.");
  return result?.ok ? result : { ...result, ok: false, values: { otp } };
}

/** Emails a code that confirms account deletion. */
export async function requestDeleteCode(): Promise<ActionState> {
  return send((token) => api(token).POST("/api/v1/users/me/deletion-request"), "We couldn't send the code.", "We sent a code to your email.");
}

export async function deleteAccount(_prev: ActionState, form: FormData): Promise<ActionState> {
  const otp = field(form, "otp");
  const password = String(form.get("password") ?? "");
  const errors: FieldErrors = {};
  if (!otp) errors.otp = "Enter the code from your email.";
  if (Object.keys(errors).length > 0) return { ok: false, errors, values: { otp } };

  const result = await send((token) => api(token).DELETE("/api/v1/users/me", { body: { otp, password: password || undefined } }), "We couldn't delete your account.");
  if (result?.ok) redirect("/logout");
  return { ...result, ok: false, values: { otp } };
}