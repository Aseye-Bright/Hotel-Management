"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { api } from "@/features/shared/api/server-client";
import { getTokens } from "@/features/auth/lib/session";
import { NETWORK_ERROR, errorMessage } from "@/features/auth/lib/errors";
import { SETTINGS_PATH } from "../lib/constants";
import type { EmailState } from "../types/email";

type Reply = { response: Response; error?: unknown };

async function send(run: (token?: string) => Promise<Reply>, fallback: string, done: string): Promise<EmailState> {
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

/** Sends a fresh verification link to the signed-in user's current email. */
export async function resendVerification(): Promise<EmailState> {
  return send((token) => api(token).POST("/api/v1/auth/resend-verification-email"), "We couldn't send the verification email.", "We sent a new verification link to your email.");
}

/** Starts an email change. The new address only takes effect once its owner opens the link we send there. */
export async function requestEmailChange(_prev: EmailState, form: FormData): Promise<EmailState> {
  const newEmail = String(form.get("newEmail") ?? "").trim();
  const currentPassword = String(form.get("currentPassword") ?? "");

  const errors: NonNullable<EmailState>["errors"] = {};
  if (!/^\S+@\S+\.\S+$/.test(newEmail)) errors.newEmail = "Enter a valid email address.";
  if (!currentPassword) errors.currentPassword = "Enter your password to confirm it is you.";
  if (Object.keys(errors).length > 0) return { ok: false, errors, values: { newEmail } };

  const result = await send(
    (token) => api(token).POST("/api/v1/auth/change-email", { body: { newEmail, currentPassword } }),
    "We couldn't start the email change.",
    `We sent a confirmation link to ${newEmail}. Your email changes once you open it.`,
  );
  return result?.ok ? result : { ...result, ok: false, values: { newEmail } };
}